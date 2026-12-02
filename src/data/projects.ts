export type Project = {
  name: string;
  blurb: string;
  stack: string[];
  repo: string;
  live?: string;
};

const gh = "https://github.com/Ahmed-Aladdin-Khidr";

export const projects: Project[] = [
  {
    name: "Bright Smile + Bookwell",
    blurb: "A complete WordPress site for a dental studio: custom block theme and appointment booking plugin (slots, REST API, HTML emails). Lighthouse 100 for accessibility and SEO.",
    stack: ["WordPress", "PHP", "Block theme", "REST API", "PHPUnit"],
    repo: `${gh}/bookwell`,
    live: "https://booking.aladdinpop.com",
  },
  {
    name: "Flash Sale Checkout API",
    blurb: "High-concurrency checkout with stock holds, no overselling and idempotent payment webhooks.",
    stack: ["Laravel 12", "Redis", "Docker"],
    repo: `${gh}/flash-sale`,
  },
  {
    name: "DentMaster",
    blurb: "Local-first dental practice desktop app with backups and password protection.",
    stack: ["Flutter", "Dart", "SQLite"],
    repo: `${gh}/dentmaster`,
  },
  {
    name: "Social Network",
    blurb: "Posts, follows and auth with a React client and a Node.js REST API.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    repo: `${gh}/social-network-react-demo-app`,
  },
  {
    name: "Job Board",
    blurb: "Job listing and detail pages with reusable Blade components (in progress).",
    stack: ["Laravel 12", "Blade", "MySQL"],
    repo: `${gh}/Laravel-job-board`,
  },
];
