export const approved = __APPROVED__;
export const githubUser = __GITHUB_USER__;
export const production = __PRODUCTION__;

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
/** Prefix an internal path with the deployment base path. */
export const u = (path: string) => base + path;

export const profile = {
  name: "Joshua Herron",
  email: "j.herron17@outlook.com",
  location: "Atlanta, Georgia",
  github: githubUser ? "https://github.com/" + githubUser : null,
};

export const work = [
  {
    slug: "website-migration",
    organization: "Nevermore Crisis & Security Advisors",
    shortName: "Nevermore",
    title: "Redesigning and migrating a consulting firm’s website",
    shortTitle: "Client website implementation and migration",
    type: "Client engagement",
    dates: "Aug 2025–Jan 2026",
    role: "Sole developer and project lead",
    stack: "HTML, CSS, JavaScript · Netlify · DNS · Search Console",
    description: "I worked out what the firm’s buyers needed, turned it into a site plan, then built and migrated the site myself through hosting, DNS, redirects and handoff. The client left the project decisions to me.",
  },
  {
    slug: "skincentric",
    organization: "Skincentric",
    shortName: "Skincentric",
    title: "Building and running a SaaS partner program",
    shortTitle: "Partner sales, onboarding and product operations",
    type: "Student-led startup",
    dates: "Dec 2023–Sep 2026",
    role: "Founder, partner sales, engineering and operations",
    stack: "Flutter · Firebase · Node.js · Stripe",
    description: "I pitched, signed and supported salons and skincare businesses, and built the iOS app, Stripe billing and reporting behind the program. Collaborators early on, then solo.",
  },
  {
    slug: "activation-study",
    organization: "Kennesaw State University",
    shortName: "KSU senior design",
    title: "Measuring where new users got stuck",
    shortTitle: "Data-driven process improvement",
    type: "Solo senior design",
    dates: "Spring 2026",
    role: "Sole analyst",
    stack: "Statistical process control · two-proportion tests · Python",
    description: approved.ksuAggregateResults
      ? "A statistical study of first-use activation using actual product data. Activation went from 2 of 17 new users to 17 of 29 after the first change."
      : "A statistical study of first-use activation using actual product data, from the metric definition through two product changes and the final analysis.",
  },
  {
    slug: "sentinel",
    organization: "Project Sentinel",
    shortName: "Project Sentinel",
    title: "A report approval system that keeps the record intact",
    shortTitle: "Enterprise workflow systems",
    type: "Prototype for a proposed pilot",
    dates: "Aug–Sep 2026",
    role: "Requirements, architecture and development",
    stack: "React · TypeScript · C# / .NET · PostgreSQL",
    description: "I scoped a reporting-first pilot with a prospective security services client and built the prototype: supervisor review, correction and approval, with approved versions locked. The pilot wasn’t signed.",
  },
] as const;

export type Work = (typeof work)[number];

export const repositories = [
  {
    id: "migration",
    name: "migration-readiness-checks",
    title: "Migration readiness checks",
    language: "JavaScript · Node.js",
    related: "website-migration",
    summary: "Checks a site migration plan before launch: redirect chains and cycles, missing destinations, stale sitemap entries, broken navigation targets and legacy paths nobody decided on.",
  },
  {
    id: "partner",
    name: "partner-onboarding-workflow",
    title: "Partner onboarding workflow",
    language: "JavaScript · Node.js",
    related: "skincentric",
    summary: "Replays enrollment and subscription events for partner organizations. Paid access takes precedence over a sponsored invitation, and the monthly report counts each member once.",
  },
  {
    id: "cohort",
    name: "activation-analysis",
    title: "Reproducible activation analysis",
    language: "Python · SQLite",
    related: "activation-study",
    summary: "Assigns users to cohorts by first start, measures a two-step activation inside a fixed window and reports rates with Wilson intervals and the reason each non-activation fell short.",
  },
] as const;

export const repoUrl = (name: string) => (githubUser ? `https://github.com/${githubUser}/${name}` : null);

export const navigation = [
  { href: "/work/", label: "Work", external: false },
  { href: "/experience/", label: "Experience", external: false },
  { href: "/about/", label: "About", external: false },
  { href: "/contact/", label: "Contact", external: false },
  profile.github
    ? { href: profile.github, label: "GitHub", external: true }
    : { href: "/technical-work/", label: "Code", external: false },
];
