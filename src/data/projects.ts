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
};

export type Project = {
  slug: string;
  name: string;
  /** Type badge, e.g. "WordPress plugin". */
  type: string;
  blurb: string;
  stack: string[];
  repo: string;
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
};

const gh = "https://github.com/Ahmed-Aladdin-Khidr";

export const projects: Project[] = [
  {
    slug: "speed-security-toolkit",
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
    slug: "bookwell",
    main: true,
    mockup: "bookwell",
    campaign: "booking",
    idea: "Clinics and studios pay once for theme + booking plugin instead of a monthly booking-SaaS fee.",
    name: "BookWell",
    type: "WordPress theme + plugin",
    blurb:
      "A complete WordPress site for a fictional dental studio: custom block theme and appointment booking plugin (slots, REST API, HTML emails). Lighthouse 100 for accessibility and SEO.",
    stack: ["WordPress", "PHP", "Block theme", "REST API", "PHPUnit"],
    repo: `${gh}/bookwell`,
    live: "https://booking.aladdinpop.com",
    screen: "bookwell",
    ogImage: "/og/bookwell-mockup.jpg",
    caseStudy: {
      summary: "A custom block theme and a booking plugin, built from scratch and running as a live WordPress demo.",
      seoTitle: "Bookwell — WordPress Booking Plugin",
      seoDescription:
        "Custom block theme and appointment booking plugin with REST API and HTML emails; Lighthouse 100 accessibility and SEO.",
      year: "2026",
      problem: [
        "Small clinics need a fast site and a simple way to book a time slot, without double bookings and without a heavy third-party booking service.",
      ],
      built: [
        "Bright Smile, a block theme (theme.json v3): palette, fluid type and spacing, self-hosted font, templates for home, pages, services and 404, and block patterns for every section.",
        "Bookwell, a booking plugin: services with duration and price, opening hours per weekday, and a free-slot engine that respects closing time, existing bookings and past times.",
        "REST API (GET services, GET slots, POST bookings with a nonce), a three-step accessible booking form in vanilla JS, and a confirmation screen with an add-to-calendar file.",
        "HTML emails to the customer and the business with a plain-text fallback and a preview screen in wp-admin.",
      ],
      decisions: [
        "No double booking: each booking re-checks its slot inside a per-day MySQL lock (GET_LOCK).",
        "The slot engine is pure PHP with unit tests, so the hardest logic is tested without WordPress.",
        "Vanilla JS for the booking form, no jQuery, to keep the front end light.",
        "CI runs lint, WordPress Coding Standards and PHPUnit on PHP 8.1 and 8.3 for every PR; merges deploy the demo to Cloudflare Pages.",
      ],
      results: ["Mobile Lighthouse on every page: Performance 98–99, Accessibility 100, Best practices 100, SEO 100."],
    },
  },
  {
    slug: "bloom-and-root",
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
];

const order = ["aladdin-secure", "bookwell", "bloom-and-root", "speed-security-toolkit", "market-pulse"];
export const mainProjects = order.map((s) => projects.find((p) => p.slug === s)!);
export const moreProjects = projects.filter((p) => !p.main);
/** Live link with the portfolio crosslink UTM. */
export const liveUrl = (p: Project) =>
  p.live ? `${p.live}${p.live.includes("?") ? "&" : "?"}utm_source=portfolio&utm_medium=crosslink&utm_campaign=${p.campaign ?? p.slug}` : undefined;
export const caseStudies = projects.filter((p) => p.caseStudy);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
