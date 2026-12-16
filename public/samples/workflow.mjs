const day = 24 * 60 * 60 * 1000;
const priority = { "paid.ended": 0, "paid.started": 1, "invite.accepted": 2 };
const validId = (s) => typeof s === "string" && /^[a-z][a-z0-9-]{0,63}$/.test(s);

function utc(value, field) {
  const ms = Date.parse(value);
  if (typeof value !== "string" || !Number.isFinite(ms) ||
    new Date(ms).toISOString().replace(".000Z", "Z") !== value) {
    throw new TypeError(field + " requires a whole-second UTC timestamp");
  }
  return ms;
}

function readPrograms(list) {
  if (!Array.isArray(list)) throw new TypeError("programs must be an array");
  const programs = new Map();
  for (const p of list) {
    if (!p || !validId(p.id) || typeof p.ready !== "boolean" || programs.has(p.id)) {
      throw new TypeError("Programs must have unique valid IDs and a readiness flag");
    }
    programs.set(p.id, p.ready);
  }
  return programs;
}

function normalizeEvents(events, programs) {
  if (!Array.isArray(events)) throw new TypeError("events must be an array");
  const byId = new Map();
  let retries = 0;
  for (const event of events) {
    if (!event || !validId(event.id) || !validId(event.member) || !programs.has(event.organization) ||
        !Object.hasOwn(priority, event.type)) throw new TypeError("Invalid event identity or type");
    const time = utc(event.at, "event.at");
    const until = event.type === "paid.started" ? utc(event.until, "event.until") : null;
    if (until !== null && until <= time) throw new TypeError("Paid access must end after its start");
    const normalized = {
      id: event.id, organization: event.organization, member: event.member,
      type: event.type, time, until,
    };
    const existing = byId.get(normalized.id);
    if (existing && JSON.stringify(existing) !== JSON.stringify(normalized)) {
      throw new TypeError("Conflicting event ID: " + event.id);
    }
    if (existing) retries += 1;
    else byId.set(normalized.id, normalized);
  }
  return {
    retries,
    rows: [...byId.values()].sort((a,b) =>
      a.time - b.time || priority[a.type] - priority[b.type] || a.id.localeCompare(b.id)),
  };
}

function accessAt(member, clock) {
  if (member.paidUntil !== null && clock < member.paidUntil) return "paid";
  if (member.sponsoredUntil !== null && clock < member.sponsoredUntil) return "sponsored";
  return "none";
}

export function runWorkflow({ programs: programDefinitions, events, period, asOf, invitationDays }) {
  if (!Number.isInteger(invitationDays) || invitationDays < 1 || invitationDays > 90) {
    throw new TypeError("invitationDays must be an integer from 1 to 90");
  }
  const from = utc(period?.start, "period.start");
  const to = utc(period?.end, "period.end");
  const clock = utc(asOf, "asOf");
  if (from >= to || clock < from) throw new TypeError("Choose a positive period with a cutoff on or after its start");
  const programs = readPrograms(programDefinitions);
  const { rows, retries } = normalizeEvents(events, programs);

  const decisions = [];
  const members = new Map();
  const monthlyActivations = new Map([...programs.keys()].map((id) => [id, new Set()]));
  for (const event of rows) {
    if (event.time > clock) break;
    const key = event.organization + "/" + event.member;
    const state = members.get(key) ?? { organization: event.organization, member: event.member, paidUntil: null, sponsoredUntil: null };
    let outcome;
    switch (event.type) {
      case "paid.started":
        state.paidUntil = event.until;
        outcome = "paid-set";
        break;
      case "paid.ended":
        outcome = state.paidUntil && state.paidUntil > event.time ? "paid-ended" : "no-current-paid";
        state.paidUntil = null;
        break;
      case "invite.accepted": {
        const active = accessAt(state, event.time);
        if (!programs.get(event.organization)) outcome = "finish-setup";
        else if (active === "paid") outcome = "keep-paid";
        else if (active === "sponsored") outcome = "already-sponsored";
        else {
          state.sponsoredUntil = event.time + invitationDays * day;
          outcome = "sponsored";
          if (event.time >= from && event.time < to) monthlyActivations.get(event.organization).add(event.member);
        }
        break;
      }
    }
    members.set(key, state);
    decisions.push({ event: event.id, organization: event.organization, member: event.member, outcome });
  }
  const organizations = [...programs.keys()].sort().map((id) => {
    const active = [...members.values()].filter((m) => m.organization === id).map((m) => accessAt(m, clock));
    return {
      id, activationMembers: [...monthlyActivations.get(id)].sort(),
      activePaidAtCutoff: active.filter((state) => state === "paid").length,
      activeSponsoredAtCutoff: active.filter((state) => state === "sponsored").length,
    };
  });
  return { asOf, period, finalizedWindow: clock >= to, duplicateInputRetries: retries, organizations, decisions };
}
