type ServicePage = {
  slug: string; title: string; description: string; intro: string; work: string[];
  outcomes: string; project: string; projectName: string; contact: string;
  details?: { title: string; text: string }[];
  proof?: { slug: string; label: string; note: string }[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "wordpress-website-development",
    title: "WordPress website development",
    description: "WordPress business websites built for clear content, mobile visitors and straightforward editing. Work directly with Ahmed Aladdin, remotely from Egypt.",
    intro: "Your website should explain what your business does, help visitors take the next step and stay practical to update. I build WordPress business websites and improve existing ones, with a written scope, a staging review and checks before launch.",
    work: [
      "Plan the pages, visitor journeys and editing needs around your business. Agree who supplies copy, images and translations before development starts.",
      "Build responsive WordPress templates and reusable content sections. Choose a block theme, custom theme or suitable existing tools around the editing workflow and maintenance needs.",
      "Review mobile navigation, readable content, touch targets and contact forms, alongside desktop layouts. Measure performance on both mobile and desktop and document the test conditions.",
      "Set up agreed search foundations: descriptive page titles, headings, canonical URLs and sitemap discovery. Search rankings and traffic are not guaranteed.",
      "Review plugin choices, permissions, updates and hosting requirements. Scope WooCommerce, custom plugins, migrations or third-party integrations separately when needed.",
    ],
    outcomes: "You receive the agreed website, a record of the checks and a handover explaining how to edit content and maintain the setup. Domain, hosting, paid licenses, access ownership, backup responsibilities and any ongoing care are agreed in the proposal. You should know what you control and which recurring costs remain before launch.",
    project: "bloom-and-root",
    projectName: "Bloom & Root WordPress case study",
    details: [
      { title: "Remote delivery, with clear review points", text: "I work remotely from Egypt and welcome enquiries from the US, UK, Europe, Egypt and the Gulf. We agree communication, time-zone overlap and review milestones for your team. Scope, cost and timing follow a discussion of your pages, content and integrations; they are not fixed by a country name." },
      { title: "Arabic and English websites", text: "Arabic/RTL and English content can be included in the scope. We agree the translation workflow and review navigation, layouts and forms in each required language. Translated content and paid multilingual tools are accounted for explicitly." },
      { title: "A practical launch and handover", text: "Review the staged site before launch. The final checks cover the agreed pages, links, important forms and mobile and desktop behavior. Hosting access and credentials use an agreed secure channel, never the public contact form. Ongoing updates and support need an explicit care scope." },
      { title: "How do AI tools fit the work?", text: "I use AI tools to help draft code and explore implementation options. I review the changes and check important user journeys before release. Any visitor-facing AI feature needs its own agreed scope, data handling and tests." },
    ],
    proof: [
      { slug: "bookwell-clinic-platform", label: "Bookwell Platform", note: "Released clinic-management platform with separate editable Arabic/English WordPress marketing, native Flutter and React apps, and verified public download links." },
      { slug: "speed-security-toolkit", label: "Speed & Security Toolkit", note: "Personal project showing measured WordPress performance and security work; its recorded results belong to that project, not a promise for your site." },
      { slug: "aladdin-contact", label: "Aladdin Contact", note: "Personal shared contact service showing enquiry storage and email notification behavior. Integration depends on the site's agreed needs." },
    ],
    contact: "Tell me what your business does, whether this is a new site or a redesign, the pages and languages you need, and any deadline or budget range. Include the public site URL if you have one. I will review the requirements before proposing a scope; please do not include passwords or customer data.",
  },
  {
    slug: "wordpress-speed-optimization",
    title: "WordPress speed optimization",
    description: "WordPress performance work focused on Core Web Vitals, image loading, caching and script weight, with before-and-after measurements.",
    intro: "A slow WordPress site needs a measured diagnosis. I check what delays the main content, what shifts the layout and what keeps the browser busy before changing the site.",
    work: ["Measure representative pages on mobile and desktop, including product or booking pages where relevant.", "Review image dimensions and formats, hero loading, fonts, third-party scripts and overlapping plugins.", "Improve caching and asset delivery, then compare the same pages and test important interactions."],
    outcomes: "The handover includes the changes made, before-and-after lab measurements and remaining constraints. Lighthouse is a lab test; real-user Core Web Vitals depend on visitors, devices and enough field data.",
    project: "speed-security-toolkit",
    projectName: "Speed & Security Toolkit",
    details: [{ title: "How are performance changes checked?", text: "AI tools can help me explore code changes; profiling and repeatable before-and-after measurements determine whether a change helps your site. Mobile and desktop checks are recorded separately." }],
    contact: "Send the site URL, the pages that feel slow and any recent changes. Please leave passwords and other private access details out of the form.",
  },
  {
    slug: "wordpress-security-hardening",
    title: "WordPress security hardening",
    description: "WordPress security reviews and hardening for HTTPS, headers, exposed endpoints, login protection and access roles, followed by verification.",
    intro: "Security hardening starts with the actual WordPress setup. I review the exposed surface and apply changes that fit the site, while checking that logins, integrations and public features still work.",
    work: ["Review HTTPS, security headers, exposed files and unnecessary public endpoints.", "Check login protection and role permissions, and assess XML-RPC or user enumeration against the site's integrations.", "Test changes before release, repeat the checks and document issues that need hosting or application changes."],
    outcomes: "You receive a record of the checks, changes and unresolved findings. Hardening reduces exposure; it does not guarantee that a site cannot be compromised. Malware removal and incident recovery need a separate assessment.",
    project: "aladdin-secure",
    projectName: "Aladdin Secure case study",
    details: [{ title: "How are hardening changes reviewed?", text: "I use AI tools to help draft implementation options, then review the code and verify permissions, exposed endpoints and important integrations against the agreed setup." }],
    contact: "Describe the concern and share the public site URL. Do not send credentials, private logs or sensitive customer data through the contact form.",
  },
  {
    slug: "custom-wordpress-plugin-development",
    title: "Custom WordPress plugin development",
    description: "Custom WordPress plugins for booking workflows, REST endpoints, admin screens and WooCommerce logic, with maintainable code and tested permissions.",
    intro: "A custom plugin makes sense when an existing plugin cannot fit the workflow cleanly. I turn the requirement into a small, reviewable scope that keeps business logic separate from the theme.",
    work: ["Define the workflow, data model, roles and acceptance criteria before implementation.", "Build the required hooks, REST endpoints and admin screens with input validation and permission checks.", "Test important logic and user flows, document setup and consider updates and compatibility before release."],
    outcomes: "The deliverable is the agreed plugin code, setup instructions and a record of validation. Integrations, migration and ongoing maintenance are scoped around the actual site rather than assumed.",
    project: "bookwell",
    projectName: "Bright Smile Studio booking plugin case study",
    details: [{ title: "How does AI-assisted development fit a custom plugin?", text: "AI tools support draft code and implementation choices. I review the plugin logic and check inputs, permissions and important workflows before handover. An AI-powered product feature is a separate requirement to agree and test." }],
    contact: "Describe the workflow, the plugins it must work with and what a successful result would do. A short example is enough to start.",
  },
];
