export type Result = { label: string; value: string };

export type CaseStudy = {
  /** One line under the H1. */
  summary: string;
  seoTitle: string;
  seoDescription: string;
  year: string;
  problem: string[];
  built: string[];
  decisions: string[];
  results: string[];
  screenshots?: { src: string; width: number; height: number; alt: string; caption: string }[];
};

export type Project = {
  slug: string;
  name: string;
  /** Type badge, e.g. "WordPress plugin". */
  type: string;
  blurb: string;
  stack: string[];
  repo: string;
  additionalRepos?: { label: string; url: string }[];
  additionalLinks?: { label: string; url: string }[];
  live?: string;
  /** Label for the live link (default "Live demo"). */
  liveLabel?: string;
  featured?: boolean;
  /** Screenshot base name in /public/screens (without width/extension). Absent = code card. */
  screen?: string;
  results?: Result[];
  resultsNote?: string;
  demoNote?: string;
  caseStudy?: CaseStudy;
  /** Static 1200x630 JPG in /public used as og:image. */
  ogImage?: string;
  /** One-line business idea: who it is for and how it makes money. */
  idea?: string;
  /** Showcase mockup base name in /public/mockups (-800/-1600.webp). */
  mockup?: string;
  /** utm_campaign for crosslinks to the live site. */
  campaign?: string;
  /** Show on the home page as a main project. */
  main?: boolean;
  /** Order within the featured selection; derived from these same project records. */
  homeOrder?: number;
  status?: string;
  /** Real screenshot, diagram or cover used when no laptop mockup exists. */
  image?: { src: string; srcSet?: string; width: number; height: number; alt: string };
};

const gh = "https://github.com/Ahmed-Aladdin-Khidr";

export const projects: Project[] = [
  {
    slug: "speed-security-toolkit",
    homeOrder: 4,
    main: true,
    mockup: "speed-security",
    campaign: "speed-security",
    idea: "Free plugin core; agencies running many WordPress sites pay for setup and monthly care.",
    name: "Speed & Security Toolkit",
    type: "WordPress plugin",
    featured: true,
    blurb:
      "Speed and hardening for WordPress as a real admin product: live Speed and Security scores, one-click recommended setup, a hardening checklist with fixes, and a log of blocked attacks.",
    stack: ["PHP", "WordPress", "Security headers", "GitHub Actions", "Docker"],
    repo: `${gh}/wp-speed-security`,
    live: "https://bloom.aladdinpop.com",
    screen: "bloom",
    ogImage: "/og/speed-security-mockup.jpg",
    results: [
      { label: "Security headers", value: "0 → 5" },
      { label: "Lighthouse", value: "97 → 98" },
    ],
    resultsNote:
      "Measured on the demo site. The speed gain is small because the site was already fast; the security change is the big one.",
    demoNote: "Demo shop: Bloom & Root, a fictional plant studio.",
    caseStudy: {
      summary: "A WordPress plugin that turns speed and security tuning into a few clear switches with live scores.",
      seoTitle: "Speed & Security Toolkit for WordPress",
      seoDescription:
        "WordPress plugin for speed and hardening: live scores, one-click setup, security headers and a log of blocked attacks.",
      year: "2026",
      problem: [
        "Most WordPress sites ship with the same small leaks: emoji and oEmbed scripts nobody uses, an open XML-RPC endpoint, a visible version number, user listing through the REST API and no security headers.",
        "Fixing them usually means a pile of snippets in functions.php or several plugins. The goal was one plugin that explains each change and shows its effect.",
      ],
      built: [
        "Admin screen with live Speed and Security scores and a one-click recommended setup.",
        "10 documented switches. Speed: remove emoji and oEmbed scripts, eager-load the first content image with fetchpriority=\"high\", optional script defer, slower Heartbeat.",
        "Security: disable XML-RPC, hide the WordPress version, send security headers (nosniff, frame, referrer, permissions, HSTS on HTTPS), block ?author= scans and guest REST user listing, limit failed logins to 5 per 15 minutes per IP.",
        "A home page check, a hardening checklist with fixes, and an activity log of blocked attacks.",
      ],
      decisions: [
        "Every switch is documented in the admin screen, so the site owner knows what changes and why.",
        "Failed logins are limited per IP (5 per 15 minutes), and guest REST user listing and ?author= scans are blocked, so usernames are harder to find and guess.",
        "Local WordPress in Docker for development; the demo content (Bloom & Root) is its own small plugin so the toolkit stays clean.",
        "GitHub Actions lints the plugin on PHP 8.1, 8.3 and 8.4 on every PR, then deploys to the demo site on merge to main.",
      ],
      results: [
        "Security headers on the demo site: 0 → 5.",
        "Mobile Lighthouse performance: 97 → 98. Small, because the site was already fast; the security change is the big one.",
      ],
    },
  },
  {
    slug: "aladdin-secure",
    homeOrder: 2,
    main: true,
    mockup: "aladdin-secure",
    campaign: "wp-secure",
    idea: "The scan is free and brings owners in; audits, hardening and monthly care are the paid plans.",
    name: "Aladdin Secure",
    type: "WordPress site + scanner",
    blurb:
      "A WordPress security service as a real site: a free passive scanner (12 check areas, A–F grade, top 5 fixes), plans, signup and contact, on a custom block theme. Business idea: the scan is free; audits, hardening and monthly care are the paid part.",
    stack: ["WordPress", "PHP", "Block theme", "ACF", "Cloudflare Workers", "Node test"],
    repo: `${gh}/wp-secure`,
    live: "https://secure.aladdinpop.com/",
    liveLabel: "Try the free scan",
    screen: "aladdin-secure",
    ogImage: "/og/aladdin-secure-mockup.jpg",
    caseStudy: {
      summary: "A WordPress security business site with a free passive scanner that grades any site and lists the fixes.",
      seoTitle: "Aladdin Secure: WordPress security scanner and service",
      seoDescription:
        "Custom WordPress site with a free passive security scanner (A–F grade, top fixes), plans, signup and contact.",
      year: "2026",
      problem: [
        "Small business WordPress sites are usually hacked through simple, visible gaps: old versions, exposed files, open user lists, missing headers.",
        "Owners rarely know which of these apply to them, or what to fix first.",
      ],
      built: [
        "A scanner on a Cloudflare Worker: 12 passive check areas (HTTPS/TLS, headers, cookies, core and plugin versions, exposed files, users, login and XML-RPC, info leaks, email DNS, reputation, WAF), at most 40 requests per scan, severity, evidence and a fix for each finding.",
        "A WordPress plugin around it: consent, per-IP quotas, saved scans for accounts, a printable report, and admin-only storage of every scan.",
        "A custom block theme with ACF plans, a blog with original art, signup with double opt-in and a contact form.",
      ],
      decisions: [
        "Passive only: GET/HEAD requests a normal visitor makes; anything that cannot be checked says so instead of passing.",
        "SSRF-safe target handling: public IPs only, no redirects followed, ports 80/443.",
        "Unit tests with fixtures from real sites; a crawl QA and Lighthouse on every page before release.",
      ],
      results: ["Mobile Lighthouse: Performance 94–100, Accessibility 96–100, Best practices 100."],
    },
  },
  {
    slug: "market-pulse",
    status: "Live market-data demo",
    homeOrder: 5,
    main: true,
    mockup: "market-pulse",
    campaign: "market-pulse",
    idea: "A real-time dashboard engine that trading and fintech teams can license or have customised.",
    name: "Market Pulse",
    type: "Real-time web app",
    blurb:
      "A live trading-style dashboard: prices update many times a second, with a price chart, order book (who wants to buy and sell, and at what price), recent trades and a practice buy/sell ticket.",
    stack: ["JavaScript", "WebSocket", "Canvas", "Cloudflare"],
    repo: `${gh}/market-pulse`,
    live: "https://markets.aladdinpop.com",
    screen: "market-pulse",
    ogImage: "/og/market-pulse-mockup.jpg",
    results: [
      { label: "Live updates", value: "100+/sec" },
      { label: "Smooth screen", value: "60 fps" },
    ],
    demoNote: "Uses free public crypto market data (it trades 24/7). Practice trades only: no money, no accounts.",
    caseStudy: {
      summary: "A web dashboard that shows live market prices second by second and stays smooth while hundreds of updates arrive.",
      seoTitle: "Market Pulse — Live Market Data Dashboard",
      seoDescription:
        "Live market dashboard in JavaScript: WebSocket price streams, order book, trade tape and a practice buy/sell ticket at 60 fps.",
      year: "2026",
      problem: [
        "Trading screens get new prices many times every second. If the page redraws on every update, it freezes, falls behind, and users see old prices.",
        "The goal: show live prices, a chart, the order book and recent trades for 6 markets, and keep the page smooth on a normal laptop or phone.",
      ],
      built: [
        "Price cards for 6 markets that flash green or red when the price moves.",
        "A live 5-minute price chart.",
        "An order book: the best 8 prices people are offering to buy and sell, with the gap (spread) between them.",
        "A trade tape: every trade as it happens, marked BUY or SELL.",
        "A practice buy/sell ticket that tracks your position and profit or loss at the live price.",
        "A status bar with updates per second, delay from the exchange, and screen frame rate.",
      ],
      decisions: [
        "One live connection (WebSocket) carries all 13 data feeds instead of opening one per market.",
        "New data is saved in memory first and the screen is redrawn at most once per frame (60 times a second), so bursts of updates never freeze the page.",
        "Only the cards that changed are redrawn; the chart is drawn on a canvas, which stays fast with thousands of points.",
        "Changing the market switches the order-book feed on the same connection, with no reconnect.",
        "If the connection drops, it reconnects by itself, waiting a little longer each try, with a backup server.",
        "Every practice order has a unique id, so a double click or a retried request is filled only once.",
      ],
      results: [
        "Handles 100–200+ live updates a second and stays at 60 frames per second.",
        "A double-submitted order is filled once (checked in the live demo).",
        "Plain JavaScript with no framework: loads instantly from Cloudflare.",
      ],
    },
  },
  {
    slug: "bookwell-clinic-platform",
    name: "Bookwell",
    status: "Free early access",
    type: "AI-assisted clinic booking",
    homeOrder: 1,
    main: true,
    featured: true,
    campaign: "bookwell-platform",
    live: "https://bookwell.aladdinpop.com/",
    liveLabel: "Explore Bookwell",
    additionalLinks: [
      { label: "Open web app / PWA", url: "https://app.bookwell.aladdinpop.com/app/" },
      { label: "Get the Android APK", url: "https://bookwell.aladdinpop.com/downloads/" },
    ],
    idea: "Help clinic teams and patients spend less time coordinating appointments and wondering when their visit will start.",
    blurb: "Easy booking with an AI Assistant built into the web and native mobile experience. Review editable suggestions, choose a clinic and time, then confirm your booking. English/Arabic, clinic campaign links and a role-scoped office desk.",
    stack: ["React", "Flutter", "Riverpod", "Node.js-compatible API", "Cloudflare D1", "OpenAPI"],
    repo: `${gh}/bookwell-api`,
    additionalRepos: [
      { label: "WordPress marketing", url: `${gh}/bookwell` },
      { label: "React app", url: `${gh}/bookwell-web` },
      { label: "Flutter app", url: `${gh}/bookwell-app` },
      { label: "API contract and clients", url: `${gh}/bookwell-sdk` },
    ],
    image: { src: "/og/bookwell-clinic-platform.jpg", width: 1200, height: 630, alt: "Bookwell AI assistant suggesting an appointment on web and phone, with sample data" },
    ogImage: "/og/bookwell-clinic-platform.jpg",
    demoNote: "Free early access for real clinic workspaces, separate from the fictional Bright Smile WordPress studio. Screenshots use sample data. Public iPhone access uses the installable web app; native iOS remains a development build.",
    caseStudy: {
      summary: "An AI-assisted booking journey across web and native mobile: editable suggestions with Accept/Reject, explicit booking review, provider privacy upfront and server-enforced clinic permissions.",
      seoTitle: "Bookwell AI Assistant — clinic booking on web and mobile",
      seoDescription: "Bookwell by Ahmed Aladdin: AI-assisted clinic booking in English and Arabic, with editable native suggestions, clinic campaign links and a private office workflow across web and Flutter.",
      year: "2026",
      problem: ["Patients need a clearer visit timeline, while clinic staff need appointments, arrival confirmation and the waiting queue in one place without exposing another clinic’s records."],
      built: [
        "Separate React and Flutter implementations using generated clients from a shared OpenAPI contract, with Firebase Google and email/password authentication.",
        "Clinic setup, staff roles, availability, patient booking, arrival and reception queue workflows with server-side tenancy checks.",
        "Scheduled WebRTC consultation and notification implementations, with English/Arabic interfaces and right-to-left layouts.",
        "Editable WordPress marketing, a public signed Android APK and an installable web app for free iPhone access. Website download details refresh from validated release metadata.",
      ],
      decisions: [
        "Keep WordPress marketing, React application, Flutter client and backend responsibilities separate, with focused feature PRs.",
        "Verify clinic membership and current identity on the server; keep private app screens out of search indexes and optional app analytics off until consent.",
        "Prioritize phone layouts, clear status and explicit notification choices. Keep real clinic records separate from the old fictional booking demo.",
      ],
      results: [
        "The deployed clinic workflow and scheduled video passed scoped production acceptance with two real identities and synthetic clinic data; the test clinics were cleaned afterward.",
        "The separate web/API domains are deployed. Android native sign-in, sign-out and permission-denial journeys passed; iPhone PWA installation was verified. Production web push delivery and opt-out cleanup passed; full native OS notification-tap testing remains deferred.",
        "The public Android APK was independently checked against its signing certificate, package, version and published checksum. English/Arabic website download links passed on mobile and desktop. Marketing passed 36 CI Lighthouse runs: minimum performance 98 mobile and 100 desktop, with accessibility, best practices and SEO scores of 100. These are lab results, not visitor field measurements.",
      ],
      screenshots: [
        { src: "/product/bookwell/assistant-web-en-1440.webp", width: 1440, height: 680, alt: "Web booking assistant suggesting an appointment, with sample data", caption: "AI assistant on the web · sample data" },
        { src: "/product/bookwell/assistant-phone-en.webp", width: 720, height: 1148, alt: "Booking assistant suggesting an appointment on a phone, with sample data", caption: "AI assistant on a phone · sample data" },
        { src: "/product/bookwell/AI-patient-home-en.webp", width: 720, height: 1599, alt: "Android patient entry with required name and phone", caption: "Patient entry · Android app" },
        { src: "/product/bookwell/web-clinic-en-1440.webp", width: 1440, height: 1050, alt: "Web clinic workspace for the demo clinic", caption: "Clinic workspace on the web · demo clinic" },
        { src: "/product/bookwell/bookwell-marketing-patient-en-720.webp", width: 720, height: 1600, alt: "Native app showing a patient queue position, sample data", caption: "Native Flutter patient view · sample data" },
        { src: "/product/bookwell/bookwell-marketing-staff-en-720.webp", width: 720, height: 1600, alt: "Native clinic desk, sample data", caption: "Native Flutter clinic desk · sample data" },
      ],
    },
  },
  {
    slug: "bookwell",
    status: "Fictional studio demo",
    main: false,
    mockup: "bookwell",
    campaign: "booking",
    idea: "Clinics and studios pay once for theme + booking plugin instead of a monthly booking-SaaS fee.",
    name: "Bright Smile Studio",
    type: "WordPress theme + plugin",
    blurb:
      "A server-hosted WordPress site for a fictional dental studio: custom block theme, booking plugin, shared hardening and a separate real project enquiry flow. Mobile and desktop checks run before deployment.",
    stack: ["WordPress", "PHP", "Block theme", "REST API", "PHPUnit"],
    repo: `${gh}/bookwell`,
    live: "https://booking.aladdinpop.com",
    screen: "bookwell",
    ogImage: "/og/bookwell-mockup.jpg",
    caseStudy: {
      summary: "A custom block theme and booking plugin, built from scratch and running on WordPress/PHP/MySQL hosting with tested GitHub deployments.",
      seoTitle: "Bright Smile Studio — WordPress Booking Demo",
      seoDescription:
        "Server-hosted WordPress booking demo: custom plugin and block theme, real MySQL concurrency checks, mobile-first contact, SEO and shared security hardening.",
      year: "2026",
      problem: [
        "Small clinics need a fast site and a simple way to book a time slot, without double bookings and without a heavy third-party booking service.",
      ],
      built: [
        "Bright Smile, a block theme (theme.json v3): palette, fluid type and spacing, self-hosted font, templates for home, pages, services and 404, and block patterns for every section.",
        "Bookwell, a booking plugin: services with duration and price, opening hours per weekday, and a free-slot engine that respects closing time, existing bookings and past times.",
        "REST API (GET services, GET slots, POST bookings with a nonce), a three-step accessible booking form in vanilla JS, and a confirmation screen with an add-to-calendar file.",
        "HTML booking-email support with a plain-text fallback and an admin preview. The public fictional demo suppresses booking mail; real project enquiries use the shared Brevo-backed contact service and are retained separately.",
      ],
      decisions: [
        "No double booking: each booking re-checks its slot inside a per-day MySQL lock (GET_LOCK).",
        "The slot engine is pure PHP with unit tests, so the hardest logic is tested without WordPress.",
        "Vanilla JS for the booking form, no jQuery, to keep the front end light.",
        "CI runs PHP 8.1/8.3 lint, coding standards, unit tests, real WordPress/MySQL browser tests and independent mobile/desktop Lighthouse gates. Merges deploy the tested plugin/theme artifact to an isolated WordPress hosting directory, with checksum and rollback evidence.",
      ],
      results: ["Public hosted pages and booking flow verified, including simultaneous requests with one confirmed booking and one duplicate rejection.", "Measured cache/rewrite repairs preserve dynamic booking data; the shared security toolkit is tested against real header and public-user-list checks.", "Mobile and desktop performance are checked independently; controlled lab scores are kept separate from regional public tests and any crawler/security restrictions."],
    },
  },
  {
    slug: "bloom-and-root",
    status: "Fictional shop demo",
    homeOrder: 3,
    name: "Bloom & Root",
    type: "WordPress demo site",
    main: true,
    mockup: "bloom",
    campaign: "bloom",
    idea: "A ready small-shop site (catalogue, workshops, enquiries, journal) sold as setup plus a monthly care plan.",
    blurb:
      "A fictional plant studio built as a real small-business WordPress site: plants, workshops, a journal and an enquiry form with its own admin inbox. It is also the live test bed for the Speed & Security Toolkit.",
    stack: ["WordPress", "PHP", "Custom post type", "SEO", "Speed & Security Toolkit"],
    repo: `${gh}/wp-speed-security/tree/main/plugin/bloom-demo-content`,
    live: "https://bloom.aladdinpop.com/",
    ogImage: "/og/bloom-mockup.jpg",
    caseStudy: {
      summary: "A small-business WordPress site, seeded by a demo-content plugin, that shows the toolkit working on a real-looking shop.",
      seoTitle: "Bloom & Root: WordPress small-business demo site",
      seoDescription:
        "Fictional plant studio on WordPress: plants, workshops, journal and an enquiry form with an admin inbox, running the Speed & Security Toolkit.",
      year: "2026",
      problem: [
        "A plugin demo on an empty site proves little. Speed and security changes need a site with real pages, images, forms and posts to measure against.",
      ],
      built: [
        "A demo-content plugin that creates the pages, posts and menu of a fictional plant studio (Plants, Workshops, Journal, About, Contact).",
        "Workshops and an enquiry form that saves requests as a private post type, with an admin inbox, e-mail notice and scheduled cleanup.",
        "Per-page SEO tags and Open Graph images.",
        "A clean uninstall that removes enquiries, options and the cron job.",
      ],
      decisions: [
        "Seeded content instead of a hand-built site, so the demo can be rebuilt on any host in minutes.",
        "Images from the default WordPress theme only, so every asset is licensed.",
      ],
      results: ["Live on bloom.aladdinpop.com with the Speed & Security Toolkit active."],
    },
  },
  {
    slug: "flash-sale",
    status: "API source project",
    image: {"src": "/og/case-flash-sale.jpg", "width": 1200, "height": 630, "alt": "Flash Sale Checkout API case study cover"},
    name: "Flash Sale Checkout API",
    type: "Laravel API",
    blurb: "High-concurrency checkout with stock holds, no overselling and idempotent payment webhooks.",
    stack: ["Laravel 12", "PHP", "Redis", "Docker"],
    repo: `${gh}/flash-sale`,
    ogImage: "/og/flash-sale.jpg",
    caseStudy: {
      summary: "A checkout API that keeps selling correctly when many buyers hit the same limited stock at once.",
      seoTitle: "Flash Sale Checkout API — Laravel & Redis",
      seoDescription:
        "Laravel 12 checkout API for flash sales: stock holds, Redis atomic stock, row locks, no overselling and idempotent payment webhooks.",
      year: "2025",
      problem: [
        "In a flash sale, many buyers try to buy the last few items in the same second. A naive checkout sells more than exists (overselling) or charges twice when a payment webhook is retried.",
        "The goal: an API that always shows true stock, reserves items for a short time while the buyer pays, and handles payment callbacks safely even if they arrive twice or out of order.",
      ],
      built: [
        "GET /api/products/{id}: the real available stock right now.",
        "POST /api/holds: reserves items for about 2 minutes while the buyer checks out.",
        "POST /api/orders: turns a valid, unexpired hold into an order.",
        "POST /api/payments/webhook: payment results, processed once even when sent again or out of order.",
        "Background jobs that release expired holds and reconcile late webhooks.",
      ],
      decisions: [
        "Stock lives in Redis and changes with atomic DECRBY, so two buyers can never take the same last item.",
        "MySQL row locks (lockForUpdate) guard the order step, with automatic retry on deadlocks.",
        "Every webhook carries a unique key; a key seen before is ignored, so nobody is charged or fulfilled twice.",
        "If Redis fails, the API falls back to MySQL (circuit breaker), and jobs keep Redis and MySQL in sync.",
        "Docker Compose runs MySQL, Redis, the queue worker and Horizon for a one-command setup.",
      ],
      results: [
        "No overselling under concurrent orders.",
        "Duplicate and out-of-order payment webhooks are handled once.",
        "Expired holds return their stock automatically.",
      ],
    },
  },
  {
    slug: "dentmaster",
    status: "Desktop source project",
    image: {"src": "/og/case-dentmaster.jpg", "width": 1200, "height": 630, "alt": "DentMaster case study cover"},
    name: "DentMaster",
    type: "Desktop app",
    blurb: "Local-first dental practice desktop app with backups and password protection.",
    stack: ["Flutter", "Dart", "SQLite"],
    repo: `${gh}/dentmaster`,
    ogImage: "/og/dentmaster.jpg",
    caseStudy: {
      summary: "A Windows desktop app for small dental clinics that keeps every patient record on the clinic's own computer.",
      seoTitle: "DentMaster — Dental Clinic Desktop App",
      seoDescription:
        "Local-first Flutter desktop app for dental practices: patients, visit history, clinical images, ZIP backups and password protection. No cloud.",
      year: "2026",
      problem: [
        "Small clinics often keep patient notes on paper or in scattered files, and many don't want patient data sent to a cloud service.",
        "The goal: a simple desktop app that works fully offline, keeps data on the clinic's computer, and can be backed up and restored easily.",
      ],
      built: [
        "Patients: search by name or phone, add, edit and delete.",
        "Visit history per patient: complaint, diagnosis, treatment notes and follow-up reminders.",
        "Clinical images: attach from disk, compare original and compressed side by side, keep the chosen one.",
        "Full backup to one ZIP file (database and images) and restore from any backup.",
        "A password on every launch, stored as a bcrypt hash.",
      ],
      decisions: [
        "Local-first: no accounts, no network calls, all data in a local SQLite database (Drift).",
        "Clean Architecture: domain, data and presentation layers kept apart, with BLoC for state.",
        "Image compression in pure Dart, so there is nothing extra to install.",
      ],
      results: [
        "Runs fully offline on Windows.",
        "One-file backup and restore for moving to a new computer.",
      ],
    },
  },
  {
    "slug": "portfolio",
    "name": "aladdinpop.com",
    "type": "Developer portfolio",
    "blurb": "A Next.js portfolio with project case studies, focused service pages and a shared contact endpoint.",
    "stack": [
      "Next.js",
      "TypeScript",
      "React",
      "Cloudflare Pages"
    ],
    "repo": "https://github.com/Ahmed-Aladdin-Khidr/aladdinpop-portfolio",
    "live": "https://aladdinpop.com/",
    "liveLabel": "Open the portfolio",
    "image": {
      "src": "/project-images/portfolio.webp",
      "width": 1600,
      "height": 1000,
      "alt": "The aladdinpop.com portfolio homepage"
    },
    "ogImage": "/project-images/portfolio.png",
    "caseStudy": {
      "summary": "A static Next.js portfolio that brings my personal projects, case studies and services together.",
      "seoTitle": "aladdinpop.com: Next.js developer portfolio",
      "seoDescription": "Personal Next.js portfolio with project case studies, service pages, shared design components and a Cloudflare Worker contact form.",
      "year": "2026",
      "problem": [
        "Personal projects need more than repository links: visitors need to see what each project does, how it was built and where to try it."
      ],
      "built": [
        "A Next.js App Router site with static project case studies and focused service pages.",
        "Responsive layouts built with the shared Aladdin UI design system.",
        "Per-page metadata, structured data and a sitemap derived from the case-study records.",
        "A contact form connected to the shared Aladdin Contact Worker."
      ],
      "decisions": [
        "Static export to Cloudflare Pages keeps the public site simple to deploy.",
        "One project data file drives cards, routes and sitemap entries so new case studies appear together.",
        "Real screenshots and documented implementation details provide the project evidence."
      ],
      "results": [
        "The portfolio presents personal projects with source links and live demos where available.",
        "Each case study has its own static URL and metadata."
      ]
    }
  },
  {
    "slug": "aladdin-ui",
    "name": "Aladdin UI",
    "type": "Shared design system",
    "blurb": "CSS tokens, components, icons and motion shared across my personal sites, with reduced-motion support and versioned assets.",
    "stack": [
      "CSS",
      "JavaScript",
      "SVG",
      "Responsive design"
    ],
    "repo": "https://github.com/Ahmed-Aladdin-Khidr/aladdin-ui",
    "live": "https://ui.aladdinpop.com/",
    "liveLabel": "Read the docs",
    "image": {
      "src": "/project-images/aladdin-ui.webp",
      "width": 1600,
      "height": 1000,
      "alt": "Aladdin UI documentation with design tokens and reusable components"
    },
    "ogImage": "/project-images/aladdin-ui.png",
    "caseStudy": {
      "summary": "A shared design system that gives my personal sites a consistent visual language without copying styles between projects.",
      "seoTitle": "Aladdin UI: shared CSS design system",
      "seoDescription": "Versioned CSS tokens, reusable components, SVG icons, self-hosted fonts and motion for the Aladdin family of personal sites.",
      "year": "2026",
      "problem": [
        "Maintaining the same visual language across WordPress, Next.js and static sites becomes difficult when each site owns a separate copy of the styles."
      ],
      "built": [
        "CSS tokens for colour, typography, spacing and shapes.",
        "Reusable navigation, cards, forms, decorative patterns and an SVG icon sprite.",
        "Self-hosted fonts and a JavaScript motion module for entrances, card effects and navigation.",
        "A public documentation site and versioned assets that sites can load directly or vendor."
      ],
      "decisions": [
        "Prefixed classes and CSS variables reduce collisions with host-site styles.",
        "Reduced-motion preferences disable animation; touch devices avoid cursor and tilt effects.",
        "Versioned assets allow shared improvements while sites that need an exact release can pin it."
      ],
      "results": [
        "The same component system is used by the portfolio and personal WordPress sites.",
        "Documentation and public source make the design system reusable across different site stacks."
      ]
    }
  },
  {
    "slug": "aladdin-contact",
    "name": "Aladdin Contact",
    "type": "Cloudflare Worker API",
    "blurb": "A shared contact endpoint with input validation, origin controls, rate limiting and lead storage in Cloudflare KV.",
    "stack": [
      "JavaScript",
      "Cloudflare Workers",
      "KV",
      "REST API"
    ],
    "repo": "https://github.com/Ahmed-Aladdin-Khidr/aladdin-contact",
    "image": {
      "src": "/project-images/aladdin-contact.webp",
      "width": 1600,
      "height": 1000,
      "alt": "Architecture overview: site form to validation and rate limiting to Cloudflare KV"
    },
    "ogImage": "/project-images/aladdin-contact.png",
    "demoNote": "This is an API, with no standalone visual demo. Brevo email delivery requires the sender and API key to be configured.",
    "caseStudy": {
      "summary": "One contact endpoint for my personal sites, with validation, basic abuse controls and lead storage.",
      "seoTitle": "Aladdin Contact: shared Cloudflare Worker contact API",
      "seoDescription": "JavaScript contact API on Cloudflare Workers with origin controls, honeypot, rate limiting, Cloudflare KV lead storage and optional Brevo email.",
      "year": "2026",
      "problem": [
        "Separate contact handlers duplicate validation and make it harder to keep the source site and campaign details with each enquiry."
      ],
      "built": [
        "A Worker endpoint that accepts form or JSON submissions.",
        "Input validation, an origin allowlist, a honeypot and per-IP rate limiting.",
        "Cloudflare KV lead records containing the source site, page and campaign attribution.",
        "Brevo transactional email and an acknowledgement when the mail credentials and sender are configured."
      ],
      "decisions": [
        "Keep one endpoint for multiple personal sites instead of duplicating a handler in each site.",
        "Store leads even when email is not configured, and report the queued state honestly.",
        "Store mail credentials as Worker secrets rather than in public source."
      ],
      "results": [
        "The portfolio contact form uses the shared endpoint.",
        "The implementation separates stored leads from optional email delivery."
      ]
    }
  },
  {
    "slug": "social-network",
    additionalRepos: [{ label: "Backend on GitHub", url: "https://github.com/Ahmed-Aladdin-Khidr/Social-Network-Demo-Node.Js" }],
    "name": "Social Network",
    "type": "React + Node.js demo",
    "blurb": "A React single-page app with an Express REST API, MongoDB, JWT authentication and image uploads.",
    "stack": [
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "repo": "https://github.com/Ahmed-Aladdin-Khidr/social-network-react-demo-app",
    "image": {
      "src": "/project-images/social-network.webp",
      "width": 1600,
      "height": 1000,
      "alt": "Social Network architecture: React and Router, Express REST API and MongoDB"
    },
    "ogImage": "/project-images/social-network.png",
    "demoNote": "Personal demo project. Frontend and backend source are in separate public repositories; no hosted live demo is claimed.",
    "caseStudy": {
      "summary": "A personal social-network demo connecting a React interface to a Node.js and Express REST API.",
      "seoTitle": "Social Network: React and Express demo",
      "seoDescription": "Personal React and Node.js social-network demo with Express REST APIs, MongoDB, JWT authentication, password hashing and image uploads.",
      "year": "2026",
      "problem": [
        "A full-stack learning project needs the frontend and API to work together, including account authentication, validation and uploaded files."
      ],
      "built": [
        "A React single-page app with React Router consuming the API.",
        "An Express REST API organised into routes, controllers, models and middleware.",
        "MongoDB models with Mongoose, JWT authentication, bcrypt password hashing and express-validator validation.",
        "Image uploads using Multer."
      ],
      "decisions": [
        "Keep the frontend and API in separate public repositories.",
        "Use middleware for shared API concerns such as authentication and validation.",
        "Use a diagram to explain the implementation without implying there is a hosted live demo."
      ],
      "results": [
        "Public frontend source: github.com/Ahmed-Aladdin-Khidr/social-network-react-demo-app.",
        "Public backend source: github.com/Ahmed-Aladdin-Khidr/Social-Network-Demo-Node.Js."
      ]
    }
  },
  {
    "slug": "job-board",
    "name": "Job Board",
    "type": "Laravel learning app",
    "status": "In development",
    "blurb": "Laravel 12 job listings and detail pages with reusable Blade components, Tailwind CSS and an Eloquent data model. Still in development.",
    "stack": [
      "Laravel 12",
      "PHP",
      "Blade",
      "MySQL"
    ],
    "repo": "https://github.com/Ahmed-Aladdin-Khidr/Laravel-job-board",
    "image": {
      "src": "/project-images/job-board.webp",
      "width": 1600,
      "height": 1000,
      "alt": "Job Board architecture: Blade and Tailwind, Laravel routes and Eloquent with MySQL; in development"
    },
    "ogImage": "/project-images/job-board.png",
    "demoNote": "In development. Authentication, posting forms, search/filtering and application management are planned, not completed features.",
    "caseStudy": {
      "summary": "An incremental Laravel learning project with job listings, detail pages and a relational data model.",
      "seoTitle": "Job Board: Laravel 12 learning project",
      "seoDescription": "Laravel 12 job-board project in development: job listings, detail pages, reusable Blade components, Tailwind CSS and Eloquent employer relationships.",
      "year": "2026",
      "problem": [
        "A job-board learning project needs a useful listing interface and a clear data model before account and application workflows are added."
      ],
      "built": [
        "Job-posting migrations, an Eloquent model and relationships linking postings to employers.",
        "Factories for sample postings with salary, location, category, experience level, job type and status.",
        "Job listing and detail pages using reusable Blade layout, card, button and tag components.",
        "Responsive styling with Tailwind CSS."
      ],
      "decisions": [
        "Build incrementally and distinguish implemented screens from planned account and application workflows.",
        "Use model relationships and factories to exercise the interface with sample data.",
        "Share Blade components across listing and detail pages."
      ],
      "results": [
        "The current implementation includes listing and detail views and the supporting data model.",
        "Authentication, posting forms, search/filtering and application management remain planned."
      ]
    }
  },
];

export const mainProjects = projects.filter((p) => p.main).sort((a, b) => (a.homeOrder ?? 999) - (b.homeOrder ?? 999));
export const moreProjects = projects.filter((p) => !p.main);
export const displayedProjects = [...mainProjects, ...moreProjects];
/** Live link with the portfolio crosslink UTM. */
export const liveUrl = (p: Project) =>
  p.live ? `${p.live}${p.live.includes("?") ? "&" : "?"}utm_source=portfolio&utm_medium=crosslink&utm_campaign=${p.campaign ?? p.slug}` : undefined;
export const caseStudies = projects.filter((p) => p.caseStudy);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
