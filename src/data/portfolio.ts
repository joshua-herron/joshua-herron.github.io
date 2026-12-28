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
    slug: "skincentric",
    organization: "Skincentric",
    shortName: "Skincentric",
    title: "Building and running a SaaS partner program",
    shortTitle: "B2B Sales & SaaS Implementation",
    type: "Student-led startup",
    dates: "June 2023 – September 2026",
    role: "Founder, partner sales, engineering and operations",
    stack: "Flutter · Firebase · Node.js · Stripe",
    description: "I signed salons and skincare businesses to monthly plans, helped their staff get started and handled billing and support. I also built the iOS app, backend and partner reporting.",
  },
  {
    slug: "website-migration",
    organization: "Nevermore Crisis & Security Advisors",
    shortName: "Nevermore Crisis & Security Advisors",
    title: "Redesigning and migrating a consulting firm’s website",
    shortTitle: "Client Website Implementation",
    type: "Client engagement",
    dates: "August 2025 – January 2026",
    role: "Sole developer and project lead",
    stack: "HTML, CSS, JavaScript · Netlify · DNS · Search Console",
    description: "The firm trusted me to make project decisions on its behalf. I translated buyers’ needs into a redesign, migrated the site, checked redirects and search indexing, and handed it over.",
  },
  {
    slug: "activation-study",
    organization: "Kennesaw State University",
    shortName: "KSU senior design",
    title: "Measuring where new users got stuck",
    shortTitle: "Data-Driven Process Improvement",
    type: "Solo senior design",
    dates: "Spring 2026",
    role: "Sole analyst",
    stack: "Statistical process control · two-proportion tests · Python",
    description: approved.ksuAggregateResults
      ? "I studied how many new users completed a scan and got a plan within 24 hours. Activation rose from 2 of 17 to 17 of 29 after a reminder to start a scan. A post-scan prompt and retry followed."
      : "A statistical study of first-use activation using actual product data, from the metric definition through two product changes and the final analysis.",
  },
  {
    slug: "sentinel",
    organization: "Project Sentinel",
    shortName: "Project Sentinel",
    title: "Reporting & Approval Workflow Prototype",
    shortTitle: "Reporting & Approval Workflow Prototype",
    type: "Prototype for a proposed pilot",
    dates: "Aug–Sep 2026",
    role: "Requirements, architecture and development",
    stack: "React · TypeScript · C# / .NET · PostgreSQL",
    description: "I scoped a pilot with a prospective client and tested the prototype locally. Supervisors could return reports for correction and lock approved versions. The pilot wasn’t signed.",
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
    summary: "Checks that visitors can still reach the right pages after a move. It flags broken redirects, missing pages, stale sitemap entries and old links without a destination.",
  },
  {
    id: "partner",
    name: "partner-onboarding-workflow",
    title: "Partner onboarding workflow",
    language: "JavaScript · Node.js",
    related: "skincentric",
    summary: "Checks which plan a customer can use when a paid subscription and a partner pass overlap. The monthly report counts each member once.",
  },
  {
    id: "cohort",
    name: "activation-analysis",
    title: "Reproducible activation analysis",
    language: "Python · SQLite",
    related: "activation-study",
    summary: "Measures how many users complete a two-step process on time. It groups users by when they started and shows where each unfinished attempt stopped.",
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
