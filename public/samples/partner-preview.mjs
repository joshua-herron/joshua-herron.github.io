import { runWorkflow } from "./workflow.mjs";

const panel = document.getElementById("access-preview");
const select = panel.querySelector("select");
const controls = panel.querySelector("[data-demo-controls]");
const button = panel.querySelector("[data-run]");
const result = panel.querySelector("[data-result]");
const detail = panel.querySelector("[data-detail]");

const common = { organization:"orchard", member:"visitor" };
const invitation = { ...common, id:"current", type:"invite.accepted", at:"2026-11-19T12:00:00Z" };
const paid = { ...common, id:"paid", type:"paid.started", at:"2026-11-17T12:00:00Z", until:"2026-12-14T12:00:00Z" };
const previous = { ...invitation, id:"previous", at:"2026-11-18T12:00:00Z" };
const inputs = {
  first:{ ready:true, events:[invitation] },
  existing:{ ready:true, events:[invitation, paid] },
  setup:{ ready:false, events:[invitation] },
  repeat:{ ready:true, events:[invitation, previous] },
};
const descriptions = {
  sponsored:["Sponsored access granted.", "This invitation grants time-limited access."],
  "keep-paid":["Paid access preserved.", "The active paid plan takes precedence over the invitation."],
  "finish-setup":["Partner setup is incomplete.", "The request stays blocked until the partner is ready."],
  "already-sponsored":["Sponsored access is already active.", "The request keeps the current benefit and adds no second activation."],
};
controls.hidden = false;
button.addEventListener("click", () => {
  const selected = inputs[select.value];
  const decisions = runWorkflow({
    programs:[{ id:"orchard", ready:selected.ready }], events:selected.events,
    period:{ start:"2026-11-01T00:00:00Z", end:"2026-12-01T00:00:00Z" },
    asOf:"2026-11-30T00:00:00Z", invitationDays:14,
  });
  const outcome = decisions.decisions.find((item) => item.event === "current").outcome;
  const [summary, explanation] = descriptions[outcome];
  result.textContent = summary;
  detail.textContent = explanation + " Unique sponsored activations in this window: " + decisions.organizations[0].activationMembers.length + ".";
});
