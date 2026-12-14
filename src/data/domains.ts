import { projects, type Project } from "./projects";
import { domainNavigation } from "./domain-navigation";

export type Domain = {
  slug: string;
  name: string;
  title: string;
  description: string;
  introduction: string;
  capabilities: string[];
  background: string;
  projectSlugs: string[];
  enquiry: string;
};

export const domains: Domain[] = [
  {
    ...domainNavigation[0],
    title: "Websites and apps for clinics & healthcare",
    description: "Clinic websites, booking experiences and practice workflows across web and Flutter apps, with owned dental software examples.",
    introduction: "Make it easier for people to find a service, request an appointment and use the software around a practice. The starting point is the clinic's actual workflow, who uses it and where its data should live.",
    capabilities: ["Clinic websites with clear services and appointment journeys.", "Scheduling, staff and administration workflows.", "Patient and visit interfaces, with access and data handling scoped to the practice.", "Flutter mobile or desktop experiences, including local-first tools where appropriate."],
    background: "My production background includes healthcare learning applications. The clinic examples here are my own projects, with their scope and status shown in each case study.",
    projectSlugs: ["bookwell-clinic-platform", "dentmaster", "bookwell"],
    enquiry: "Tell me about your practice, the workflow you want to improve and the web, mobile or desktop platforms you need. Please leave patient information and credentials out of the enquiry.",
  },
  {
    ...domainNavigation[1],
    title: "Financial websites and data dashboards",
    description: "Financial-sector websites, API-driven dashboards and reporting interfaces, with Market Pulse as an owned public market-data example.",
    introduction: "Turn changing data into an interface people can read and use. Work can range from a financial business website to a dashboard, reporting portal or an integration with an existing service.",
    capabilities: ["Financial business websites and content platforms.", "Live-data dashboards, charts and reporting interfaces.", "API integrations with validation, permissions and failure handling.", "Web and app interfaces for agreed business workflows."],
    background: "Prior production work includes financial-sector web projects and integrations. Market Pulse below is my own public-data demo with practice trades, not a client trading platform.",
    projectSlugs: ["market-pulse"],
    enquiry: "Describe the audience, the data sources and the decisions the interface should support. We can then agree the integration, access and delivery scope.",
  },
  {
    ...domainNavigation[2],
    title: "Commerce websites and checkout systems",
    description: "WooCommerce websites, product catalogues, checkout flows and order integrations, supported by owned shop and checkout API projects.",
    introduction: "Build the storefront and the workflows behind it: helping customers find a product, complete a purchase and receive a useful confirmation, while giving the business a practical way to manage its content and orders.",
    capabilities: ["WooCommerce stores and editable product catalogues.", "Cart, checkout and payment integrations.", "Stock, order and webhook workflows designed around retries and concurrent requests.", "Store administration, customer journeys and agreed mobile or web interfaces."],
    background: "My production experience includes WooCommerce stores and payment integrations. The named examples below are owned projects; the shop demo is fictional and the checkout project is public API source.",
    projectSlugs: ["bloom-and-root", "flash-sale"],
    enquiry: "Share the type of products, catalogue size, current platform and the checkout or operations problem you want to solve.",
  },
  {
    ...domainNavigation[3],
    title: "Learning platforms and training apps",
    description: "Learning websites and Flutter web and mobile apps for courses, quizzes and learner administration, informed by production delivery experience.",
    introduction: "Bring the course, learner journey and administration workflow together. The right solution depends on your content, assessments, publishing process and the devices learners actually use.",
    capabilities: ["WordPress learning platforms and structured course websites.", "Flutter learner experiences across web and mobile.", "Quizzes, course navigation and learner progress workflows.", "Administration interfaces for content and day-to-day operations."],
    background: "I have delivered production learning applications on web and mobile, including course, quiz and administration experiences, alongside custom WordPress learning work.",
    projectSlugs: [],
    enquiry: "Describe your learners, course format, assessment needs and how your team publishes and manages content.",
  },
  {
    ...domainNavigation[4],
    title: "Property websites and listing experiences",
    description: "Editable property websites, listing content and enquiry journeys, drawing on production WordPress and custom-content experience.",
    introduction: "Give visitors a clear way to explore properties and make a relevant enquiry, and give your team an editing workflow that fits the information you publish.",
    capabilities: ["Property websites with tailored themes and structured listing content.", "Search, filtering and property detail experiences scoped to the catalogue.", "Enquiry capture and integrations with agreed business tools.", "Multilingual content and editing workflows where needed."],
    background: "Previous WordPress production work includes property websites, custom content types and tailored themes. Client identities and private implementation details stay confidential.",
    projectSlugs: [],
    enquiry: "Tell me about your properties, content workflow, languages and the enquiries your website should help generate.",
  },
  {
    ...domainNavigation[5],
    title: "Community platforms and hiring workflows",
    description: "Full-stack community and recruitment interfaces, illustrated by owned React/Node.js and Laravel projects with honest development status.",
    introduction: "Connect profiles, content and a useful action such as finding a role or joining a community. Agree the account model, moderation, publishing and administration needs before building the workflow.",
    capabilities: ["Community websites with profiles and content interfaces.", "Job listings, search and application journeys as an agreed scope.", "Frontend applications connected to APIs and databases.", "Administration, permissions and publishing workflows."],
    background: "My owned work includes a React and Node.js social-network demo and a Laravel job-board project. The job board is in development; planned workflows are distinguished from completed work.",
    projectSlugs: ["social-network", "job-board"],
    enquiry: "Describe the people using the platform, the content they publish and the main action they need to complete.",
  },
];

export const sharedProjectSlugs = ["speed-security-toolkit", "aladdin-secure", "portfolio", "aladdin-ui", "aladdin-contact"];

export function resolveProjects(slugs: string[]): Project[] {
  return slugs.map(slug => {
    const project = projects.find(p => p.slug === slug);
    if (!project) throw new Error(`Unknown public project: ${slug}`);
    return project;
  });
}

export const workGroups = [
  ...domains.filter(domain => domain.projectSlugs.length).map(domain => ({ title: domain.name, href: `/domains/${domain.slug}/`, projects: resolveProjects(domain.projectSlugs) })),
  { title: "Shared foundations", href: "/services/", projects: resolveProjects(sharedProjectSlugs) },
];

export const domainOrderedProjects = workGroups.flatMap(group => group.projects);
export const getDomain = (slug: string) => domains.find(domain => domain.slug === slug);
