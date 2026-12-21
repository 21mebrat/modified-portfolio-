import type { PortfolioContent } from "@/lib/i18n/types";

export const enContent: PortfolioContent = {
  meta: {
    title: "Mebrat Matebie — Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer in Addis Ababa specializing in TypeScript, React, Next.js, Node.js, Payload CMS, and dependable institutional web systems.",
  },
  nav: {
    brand: "Mebrat Matebie",
    links: [
      { label: "Work", href: "/#work" },
      { label: "Archive", href: "/#archive" },
      { label: "Experience", href: "/#experience" },
      { label: "Capabilities", href: "/#capabilities" },
      { label: "Contact", href: "/#contact" },
    ],
    cvLabel: "CV (PDF)",
  },
  hero: {
    eyebrow: "Addis Ababa · Full-Stack Software Engineer",
    coordinates: "09°01′N 38°44′E",
    headlineStart: "Engineering ",
    headlineEmphasis: "dependable",
    headlineEnd: " institutional systems & editorial web platforms.",
    intro:
      "Software Engineering graduate and Full-Stack Developer building transactional government workflows, bilingual Payload CMS platforms, and accessible interfaces in TypeScript, React, Next.js, and Node.js.",
    primaryCta: "Selected Work",
    secondaryCta: "Download CV",
    portraitAlt: "Portrait of Mebrat Matebie",
    sculptureCaption:
      "Interactive architectural relief — representing layered client, service, and transactional persistence tiers.",
    availabilityLabel: "AASTU · 2025 – Present",
    availabilityDetail:
      "Full-Stack Software Developer delivering administrative & public-sector web applications.",
    tiers: [
      {
        id: "client",
        code: "01",
        label: "Client & Editorial",
        summary: "Next.js App Router, Lexical blocks, accessible UI & locale routing.",
      },
      {
        id: "service",
        code: "02",
        label: "Service & Auth",
        summary: "RBAC, multi-step approval gates, HMAC tokens & streaming pipelines.",
      },
      {
        id: "persistence",
        code: "03",
        label: "Persistence",
        summary: "MongoDB transactions, PostgreSQL schemas & immutable audit logs.",
      },
    ],
  },
  caseStudiesSection: {
    eyebrow: "01 / Selected Case Studies",
    title: "Built for auditability, editorial clarity, and real constraints.",
    description:
      "Three flagship platforms spanning bilingual publishing, transactional government housing approvals, and registry-driven institutional content management.",
    readCaseStudy: "Read Case Study",
    liveLabel: "Live Site",
    codeLabel: "Source",
    confidentialLabel: "Confidential Institutional System",
    caseStudies: [
      {
        slug: "ethiopia-travel-journal",
        index: "01",
        title: "Ethiopia Travel Journal",
        subtitle: "Bilingual Editorial Publishing & Newsletter Platform",
        category: "Bilingual Publishing · Payload CMS 3",
        contextBadge: "Public Release · Live + Open Source",
        summary:
          "A bilingual English and Amharic travel publishing platform built with Next.js 16, Payload CMS 3, and MongoDB—featuring custom Lexical blocks, privacy-preserving view tracking, double opt-in newsletters, and Vitest/Playwright coverage.",
        problem:
          "Publishing rich editorial travel stories in both English and Amharic required more than translated strings: editors needed localized CMS controls, structured media layouts inside rich text, safe reader engagement tracking without invasive cookies, and reliable email newsletter distribution.",
        role: "Sole full-stack architect and developer—responsible for the 11-collection Payload schema, custom Lexical editor blocks, bilingual routing, newsletter delivery pipeline, privacy-preserving analytics, moderation controls, and test suites.",
        constraints: [
          "Support full English and Amharic editorial workflows, including Amharic admin translations and locale-aware routing.",
          "Track article popularity accurately without storing raw visitor PII or allowing duplicate view inflation.",
          "Keep email delivery, media hosting, and comment moderation resilient with self-hosted or fallback paths.",
        ],
        decisions: [
          {
            title: "HMAC Visitor Tokens & 24h Deduplication",
            rationale:
              "Replaced third-party trackers with HMAC-signed visitor tokens, hashed identifiers, and a MongoDB compound unique index enforcing race-safe 24-hour deduplication plus engagement ranking.",
          },
          {
            title: "Custom Lexical Editorial Blocks",
            rationale:
              "Extended Lexical with Image Gallery and Visual Media Layout blocks alongside draft/publish workflows inside Payload CMS 3.",
          },
          {
            title: "Double Opt-In Newsletter & Moderated Comments",
            rationale:
              "Built signed confirmation/unsubscribe tokens (Nodemailer), rate-limited honeypot comments, and field-level access control hiding commenter emails.",
          },
        ],
        implementation: [
          "Modeled 11 custom Payload CMS 3 collections including Articles, Destinations, Comments, Subscribers, and Newsletter Broadcasts on MongoDB (Mongoose).",
          "Customized the Payload admin interface with a branded sidebar and an analytics dashboard built with Recharts.",
          "Integrated Cloudinary media storage with an automatic local fallback path.",
          "Covered critical flows with Vitest unit/integration checks and Playwright end-to-end tests.",
        ],
        outcome:
          "Delivered as a live, public bilingual publishing system at ethiopia-travel-journal.vercel.app with verified automated test coverage via Vitest and Playwright. Production readership traffic numbers are not published.",
        evidenceNote:
          "All architectural details are grounded in the CV and public repository. Live readership metrics are omitted because verified production analytics figures are not included in the CV.",
        stack: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Payload CMS 3",
          "MongoDB",
          "Tailwind CSS 4",
          "Lexical",
          "Nodemailer",
          "Recharts",
          "Vitest",
          "Playwright",
        ],
        liveUrl: "https://ethiopia-travel-journal.vercel.app",
        codeUrl: "https://github.com/21mebrat/ethiopia-travel-journal",
        previewImage: "/projects/ethiopia-travel-journal.png",
        previewAlt: "Live homepage screenshot of Ethiopia Travel Journal",
        isConfidential: false,
        diagramTitle: "Editorial & Privacy Pipeline",
        diagramCaption:
          "Illustrative system flow summarizing Payload CMS 3 collections, Lexical blocks, HMAC deduplicated view tracking, and newsletter dispatch.",
        diagramLayers: [
          {
            id: "editorial",
            step: "01",
            label: "Editorial & Locale Layer",
            sublabel: "Next.js 16 App Router · EN / AM",
            detail: "Locale-aware routing paired with custom Lexical Image Gallery & Visual Media blocks.",
            modules: [
              "Lexical Media Blocks",
              "Draft / Publish States",
              "Recharts Admin Dashboard",
            ],
          },
          {
            id: "collections",
            step: "02",
            label: "Payload CMS 3 Domain",
            sublabel: "11 Custom Collections · RBAC",
            detail: "Admin/editor roles with field-level privacy rules hiding commenter emails from public APIs.",
            modules: [
              "Articles & Destinations",
              "Rate-Limited + Honeypot Comments",
              "Subscribers & Broadcasts",
            ],
          },
          {
            id: "services",
            step: "03",
            label: "Privacy & Delivery Services",
            sublabel: "HMAC Tokens · MongoDB Index",
            detail: "Race-safe 24-hour deduplication via compound unique index and signed Nodemailer opt-in flows.",
            modules: [
              "HMAC 24h Unique Index",
              "Double Opt-In Nodemailer",
              "Cloudinary + Local Fallback",
            ],
          },
        ],
      },
      {
        slug: "housing-applicant-management",
        index: "02",
        title: "Housing Applicant Data Management System",
        subtitle: "Transactional Approvals, Fayda Verification & Streaming Intake",
        category: "Government Programme · Institutional Platform",
        contextBadge: "Institutional System · Internal",
        summary:
          "A multi-role registration and approval platform for a government housing programme—enforcing single-use Fayda national ID verification inside MongoDB transactions, immutable proposed update states, and streaming Excel batch processing.",
        problem:
          "Managing housing applicant registrations across both physical registration stations and public channels requires strict identity uniqueness, multi-department oversight, safe post-registration corrections without overwriting historical truth, and bulk spreadsheet ingestion without exhausting server memory.",
        role: "Full-Stack Developer—designed and implemented campaign registration workflows, transactional Fayda verification consumption, immutable update-request records, organization-scoped RBAC, and streaming Excel pipelines.",
        constraints: [
          "Prevent duplicate or replayed national ID (Fayda) verifications under concurrent station and public submissions.",
          "Ensure applicant record updates remain auditable and never mutate verified state prior to explicit approval.",
          "Process large Excel batch uploads efficiently without blocking the Node.js event loop or relying on quadratic lookups.",
          "Protect citizen PII and internal agency workflows from unauthorized cross-organization access.",
        ],
        decisions: [
          {
            title: "Atomic Fayda Verification in MongoDB Transactions",
            rationale:
              "Bound national ID (Fayda) verification consumption to registration inside MongoDB transactions so each verification can only be redeemed once.",
          },
          {
            title: "Immutable Proposed Update-Request Model",
            rationale:
              "Stored proposed edits (previous vs new values, evidence) as immutable records applied to the applicant only after formal approval.",
          },
          {
            title: "Streaming Excel Pipelines with Map O(1) Lookups",
            rationale:
              "Processed bulk batch uploads and dynamic config-driven forms using Node.js streams and Map-based O(1) lookups.",
          },
        ],
        implementation: [
          "Implemented station-based and public registration campaigns backed by multi-step approval chains and JWT session security.",
          "Built configuration-driven dynamic form rendering and multilingual applicant notifications.",
          "Delivered complaint-management and update-request review interfaces with full audit trails.",
        ],
        outcome:
          "Delivered for government housing administration workflows with transactional integrity and organization-scoped access control. Operational applicant counts and internal performance benchmarks are confidential and intentionally withheld.",
        evidenceNote:
          "Public links, applicant records, internal agency URLs, and screenshots are excluded to protect citizen data privacy and institutional security. The schematic is an illustrative representation of the architecture.",
        stack: [
          "React",
          "Node.js",
          "Express",
          "MongoDB (Mongoose)",
          "MongoDB Transactions",
          "Excel Streaming",
          "JWT",
        ],
        isConfidential: true,
        diagramTitle: "Transactional Intake & Approval Schematic",
        diagramCaption:
          "Illustrative schematic — applicant records, internal endpoints, and screenshots are withheld for institutional confidentiality.",
        diagramLayers: [
          {
            id: "intake",
            step: "01",
            label: "Station & Public Intake",
            sublabel: "Dynamic Config Forms · Streaming Excel",
            detail: "Config-driven questions and streaming Excel ingestion cross-referenced via Map O(1) lookups.",
            modules: [
              "Station & Public Registration",
              "Streaming Excel + O(1) Map",
              "Multilingual Notifications",
            ],
          },
          {
            id: "governance",
            step: "02",
            label: "Fayda & Immutable Staging",
            sublabel: "Single-Use ID · Org-Scoped RBAC",
            detail: "Proposed updates preserve previous values, new values, and evidence until approved.",
            modules: [
              "Fayda Verification Gate",
              "Immutable Update Staging",
              "Multi-Step Approval Chain",
            ],
          },
          {
            id: "persistence",
            step: "03",
            label: "MongoDB Transaction Commit",
            sublabel: "Atomic Sessions · Audit Trail",
            detail: "Verification token consumption and applicant state commit atomically inside Mongoose sessions.",
            modules: [
              "Atomic Fayda Consumption",
              "Org-Isolated Queries",
              "Full Audit Trail",
            ],
          },
        ],
      },
      {
        slug: "addis-ababa-police-university-college-cms",
        index: "03",
        title: "Addis Ababa Police University College CMS",
        subtitle: "Registry-Driven Page Renderer & Explicit Service Architecture",
        category: "Institutional CMS · Design Systems",
        contextBadge: "Institutional System · Production",
        summary:
          "A production institutional CMS featuring a registry-driven dynamic page renderer, server-resolved CSS custom property theming, draft/published/archived publishing states, and explicit transactional service methods.",
        problem:
          "Institutional websites evolve frequently as departments add announcements, academic sections, and visual themes—requiring non-technical administrators to compose pages and adjust styling safely without code redeployments or fragile implicit database hooks.",
        role: "Full-Stack Developer—architected the extensible section registry, server-side theme resolution pipeline, multilingual field helpers, and explicit Mongoose service layer.",
        constraints: [
          "Allow new page section types to be introduced cleanly without modifying the core page rendering engine.",
          "Enable administrators to customize themes, style presets, and per-section overrides with zero rebuild or deployment cycle.",
          "Avoid hidden side effects from Mongoose pre-save middleware in complex multi-document updates.",
        ],
        decisions: [
          {
            title: "Registry-Driven Dynamic Page Renderer",
            rationale:
              "Decoupled page composition via a section registry so new section types plug in without altering the core renderer.",
          },
          {
            title: "Server-Resolved CSS Custom Property Style System",
            rationale:
              "Resolved admin-configured themes, presets, and per-section overrides server-side into CSS custom properties—requiring zero code deployments for visual updates.",
          },
          {
            title: "Explicit Service Methods Over Pre-Save Hooks",
            rationale:
              "Paired draft/published/archived states and multilingual field helpers with explicit service methods inside MongoDB transactions.",
          },
        ],
        implementation: [
          "Built a React frontend consuming registry-mapped sections styled via server-injected CSS variables.",
          "Engineered Node.js, Express, and MongoDB (Mongoose) service modules enforcing explicit transaction boundaries and content lifecycle states.",
          "Implemented multilingual field helpers supporting institutional content workflows.",
        ],
        outcome:
          "Deployed as a production institutional CMS enabling administrative teams to publish structured pages and manage visual presets independently. Internal admin URLs, screenshots, and institutional metrics are not publicly disclosed.",
        evidenceNote:
          "Institutional URLs, internal UI screenshots, and administrative content are withheld for institutional confidentiality. The schematic illustrates the registry and theme resolution flow.",
        stack: [
          "React",
          "Node.js",
          "Express",
          "MongoDB (Mongoose)",
          "MongoDB Transactions",
          "CSS Custom Properties",
        ],
        isConfidential: true,
        diagramTitle: "Registry Renderer & Service Schematic",
        diagramCaption:
          "Illustrative schematic — internal URLs and institutional screenshots are withheld for confidentiality.",
        diagramLayers: [
          {
            id: "renderer",
            step: "01",
            label: "Registry Page Renderer",
            sublabel: "Plug-In Section Types",
            detail: "New section components register cleanly without modifying the rendering core.",
            modules: [
              "Section Type Registry",
              "Server CSS Variables",
              "Per-Section Overrides",
            ],
          },
          {
            id: "lifecycle",
            step: "02",
            label: "Publishing & Style Presets",
            sublabel: "No-Deploy Theme Resolution",
            detail: "Draft, published, and archived states alongside multilingual field helpers.",
            modules: [
              "Draft / Published / Archived",
              "Theme & Style Presets",
              "Multilingual Field Helpers",
            ],
          },
          {
            id: "services",
            step: "03",
            label: "Explicit Service Layer",
            sublabel: "No Implicit Pre-Save Hooks",
            detail: "All multi-document mutations execute through explicit MongoDB transactional services.",
            modules: [
              "Explicit Service Methods",
              "MongoDB Transactions",
              "Deterministic State Rules",
            ],
          },
        ],
      },
    ],
  },
  supportingSection: {
    eyebrow: "02 / Client Websites & Systems Index",
    title: "Shipped client platforms & institutional archive.",
    description:
      "Public client websites paired with specialized software built across legal, tax, education, and municipal workflows.",
    visitSiteLabel: "Visit Live Site",
    clientProjects: [
      {
        title: "Bemnet Redda Accounting & Tax Services",
        liveUrl: "https://bemnetredda.netlify.app",
        domainLabel: "bemnetredda.netlify.app",
        previewImage: "/projects/bemnetredda.png",
        previewAlt: "Live website screenshot of Bemnet Redda Accounting & Tax Services",
        summary:
          "Multi-page practice website presenting six accounting & tax service areas, credentials, and a four-step client workflow.",
        scope: [
          "Six routes: Home, About, Services, Resources, Contact, Request a Consultation",
          "Consultation, phone, and WhatsApp calls to action + local SEO metadata",
        ],
        stack: ["Responsive Design", "SEO Metadata", "Netlify"],
      },
      {
        title: "Diagana Law PLLC",
        liveUrl: "https://diagana-laws.netlify.app",
        domainLabel: "diagana-laws.netlify.app",
        previewImage: "/projects/diagana-laws.png",
        previewAlt: "Live website screenshot of Diagana Law PLLC",
        summary:
          "Multi-page technology and privacy law website covering eight practice areas from AI governance and cybersecurity to public-sector counsel.",
        scope: [
          "Six routes: Home, Attorney, Services, Community, Insights, Contact",
          "Consultation booking CTAs + Open Graph & Twitter link preview metadata",
        ],
        stack: ["Responsive Design", "Open Graph", "Netlify"],
      },
    ],
    systemsIndexTitle: "Additional Systems Delivered (CV Archive)",
    systemsIndexNote:
      "Internal and academic systems documented in my CV; public links and screenshots are omitted where private.",
    systemsLedger: [
      {
        title: "Archival & Document Tracking Management System",
        summary:
          "Web system for archiving institutional documents and tracking their status and movement across offices.",
        stack: ["React", "Node.js", "Express", "MongoDB"],
      },
      {
        title: "Dormitory Management System",
        context: "Debre Markos University",
        summary:
          "Role-based administration for student dormitory allocation, room inventory, and resident records.",
        stack: ["Next.js", "Node.js", "Express", "PostgreSQL"],
      },
      {
        title: "House Audit System",
        summary:
          "Web application for auditing and verifying housing records and applicant data.",
        stack: ["React", "Node.js", "Express", "MongoDB"],
      },
      {
        title: "Content Management System",
        summary:
          "Admin-managed CMS for creating, editing, and publishing website content with role-based access.",
        stack: ["React", "Express", "MongoDB"],
      },
      {
        title: "E-commerce Store (Shopify)",
        summary:
          "Online store covering product catalogue, storefront, and order management.",
        stack: ["Next.js", "Node.js", "Express", "PostgreSQL"],
      },
      {
        title: "Driving Licence Management System",
        summary:
          "Role-based system for managing driving licence applicants and records for office staff.",
        stack: ["Java Servlets"],
      },
    ],
  },
  experienceSection: {
    eyebrow: "03 / Experience & Engineering Decisions",
    title: "Grounded in production delivery and clear architectural conventions.",
    description:
      "Verified work history and technical practices drawn from real systems—replacing generic claims with evidence.",
    experience: [
      {
        organization: "Addis Ababa Science and Technology University",
        role: "Full-Stack Software Developer",
        period: "2025 – Present",
        summary:
          "Designed and delivered multiple full-stack web applications for government office departments across administrative and academic workflows.",
        contributions: [
          "Built role-based approval and workflow systems with multi-step approval chains, audit trails, and organization-scoped access control backed by MongoDB transactions.",
          "Delivered a complaint-management module covering registration, decision, single-record views, paginated listings, and applicant claim flows for staff and the public.",
          "Implemented a letter-substitution workflow with multi-step approval chains and full audit trails, plus an external-entity update-request flow with send and decide steps.",
          "Built Excel batch-upload and export pipelines using streaming and Map-based lookups to process large datasets efficiently.",
          "Integrated national digital ID verification and multilingual notifications into public registration flows.",
        ],
        stack: [
          "React",
          "Node.js",
          "Express",
          "MongoDB (Mongoose)",
          "JWT",
          "Excel Streaming",
        ],
      },
      {
        organization: "Debre Markos University – ICT Center",
        role: "Software Engineering Intern",
        period: "2024",
        summary:
          "Contributed to internal university software operations alongside senior engineers.",
        contributions: [
          "Contributed to the development and maintenance of internal ICT systems supporting university operations.",
          "Assisted senior developers in building web features, debugging issues, and writing technical documentation.",
          "Gained hands-on experience across the software development lifecycle, team collaboration, and production deployment.",
        ],
      },
    ],
    educationTitle: "Education",
    education: {
      degree: "Bachelor of Science in Software Engineering",
      period: "2020 – 2025",
      note: "Recorded per CV (institution name omitted on CV education line).",
    },
    decisionsTitle: "Recurring Architectural Decisions",
    decisions: [
      {
        index: "01",
        title: "Explicit Service Transactions Over Implicit Model Hooks",
        evidenceProject: "Addis Ababa Police University College CMS & Housing System",
        explanation:
          "Replacing Mongoose pre-save middleware with explicit service methods wrapped in MongoDB transactions keeps multi-step mutations transparent and atomic.",
      },
      {
        index: "02",
        title: "Immutable Audit & Proposed-State Staging",
        evidenceProject: "Housing Applicant Management & AASTU Workflows",
        explanation:
          "Storing proposed updates (previous values, new values, supporting evidence) separately from live applicant records guarantees auditability before approval.",
      },
      {
        index: "03",
        title: "Privacy-Preserving Telemetry Without Cookie Bloat",
        evidenceProject: "Ethiopia Travel Journal",
        explanation:
          "HMAC-signed visitor tokens, hashed identifiers, and a 24-hour MongoDB compound unique index prevent view manipulation while respecting reader privacy.",
      },
      {
        index: "04",
        title: "Streaming Data Pipelines & Registry Extensibility",
        evidenceProject: "Housing Excel Pipelines & University College CMS",
        explanation:
          "Streaming Excel readers with O(1) Map lookups and registry-driven renderers with server-resolved CSS custom properties prevent bottlenecks as systems scale.",
      },
    ],
  },
  capabilitiesSection: {
    eyebrow: "04 / Capabilities & Stack",
    title: "Technical breadth across frontend craft, backend integrity, and testing.",
    description:
      "Tools and architectures used across shipped production systems, grouped by responsibility.",
    skillGroups: [
      {
        category: "Languages",
        items: ["TypeScript (primary)", "JavaScript (ES6+)", "Go (basic)"],
      },
      {
        category: "Frontend & CMS",
        items: [
          "React.js",
          "Next.js",
          "Payload CMS",
          "Shopify",
          "Tailwind CSS",
          "Shadcn/UI",
          "Redux Toolkit",
          "Zustand",
          "HTML5 & CSS3",
        ],
      },
      {
        category: "Backend & Security",
        items: [
          "Node.js",
          "Express.js",
          "REST API Design",
          "MVC Architecture",
          "Socket.IO",
          "JWT Authentication",
          "Clerk Auth",
          "RBAC",
          "Session Management",
        ],
      },
      {
        category: "Databases",
        items: ["PostgreSQL", "MongoDB (Mongoose)", "MySQL", "Prisma ORM", "SQL"],
      },
      {
        category: "Testing & DevOps",
        items: ["Vitest", "Playwright", "Git", "GitHub", "Docker (basic)", "AWS (basic)"],
      },
    ],
  },
  aboutContactSection: {
    eyebrow: "05 / About & Contact",
    title: "Available for full-stack product engineering & institutional systems.",
    narrative: [
      "Based in Addis Ababa, I have designed, built, and delivered more than ten web systems and websites across government administration, education, e-commerce, and professional services.",
      "My work bridges thoughtful, accessible frontend experiences with dependable backend engineering—prioritizing TypeScript safety, transactional consistency, role-based access control, and maintainable architectures.",
    ],
    contactEyebrow: "Direct Contact",
    contactTitle: "Start a conversation.",
    contactDescription:
      "Reach out directly via email or inspect my work on GitHub and LinkedIn. No third-party tracking or unverified contact forms.",
    copyEmailLabel: "Copy email",
    copiedEmailLabel: "Email copied",
    openMailLabel: "Send email",
    downloadCvLabel: "Download CV (PDF)",
    channelsLabel: "Verified Channels",
  },
  footer: {
    rights: "Mebrat Matebie. All rights reserved.",
    location: "Addis Ababa, Ethiopia",
  },
};
