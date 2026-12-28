export type ProjectType = "solo" | "team";
export type ProjectOrientation = "landscape" | "portrait";
export type ProjectStatus = "Deployed" | "In Progress" | "Completed (Local)";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  type: ProjectType;
  teamSize?: number;
  status: ProjectStatus;
  pitch: string;
  roleTitle: string;
  overview: string;
  contributions: string[];
  features: string[];
  challenges: string[];
  metrics?: { label: string; value: string }[];
  techStack: {
    frontend: string[];
    styling: string[];
    backend?: string[];
    tooling: string[];
  };
  tags: string[]; // Top tags shown on the project card
  links: {
    github: string;
    live?: string;
    liveSecondary?: string;
  };
  orientation: ProjectOrientation;
  /** Screenshots shown on the card preview (1 for landscape, 3 fanned for portrait). */
  coverImages: string[];
  screenshots: ProjectScreenshot[];
}

export interface SkillGroup {
  category: string;
  note?: string;
  items: string[];
}

export interface ArchiveItem {
  year: string;
  title: string;
  type: "Solo" | "Team" | "Experiment";
  builtWith: string[];
  note: string;
  github?: string;
  live?: string;
}

export const PROFILE = {
  name: "Shin Thant Kyaw",
  role: "Junior Frontend Developer",
  tagline:
    "I build fast, thoughtful web interfaces and interactive PWAs with React, Next.js, and TypeScript — backed by solid API & backend fundamentals.",
  location: "Myanmar · Remote-friendly",
  availability: "Open to Junior Frontend roles",
  email: "shinthantkyaw1818@gmail.com",
  resumePath: "/resume.pdf",
  socials: {
    github: "https://github.com/shinnThantKyaw",
    linkedin: "https://linkedin.com/in/your-handle", // TODO: replace with your LinkedIn URL
  },
  about: [
    "I'm a frontend-focused developer who enjoys turning complex flows into calm, snappy, and accessible interfaces. Most of my recent work sits in React, Next.js, and TypeScript — from multi-module admin dashboards to offline-ready mobile party games.",
    "Across both solo and team projects, I've collaborated through PR reviews, shared component systems, and REST API contracts. Because I also have working backend knowledge (PostgreSQL, Prisma, Supabase, auth flows), I'm comfortable debugging across the wire and shipping features end to end.",
    "Right now, I'm looking for a junior frontend role where I can learn from experienced engineers, sweat the UI details, and ship products real people love using.",
  ],
  highlights: [
    { label: "Team & Solo Projects", value: "5 Shipped" },
    { label: "Core Stack", value: "React · Next.js · TS" },
    { label: "Largest Team Size", value: "9 Devs" },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "wishire",
    title: "Wishire",
    subtitle: "Interactive Digital Gift Website Builder",
    year: "2026",
    type: "solo",
    status: "Deployed",
    pitch:
      "Build and share personalized, interactive digital gift websites for loved ones instead of plain celebration messages.",
    roleTitle: "Solo Full-Stack Developer",
    overview:
      "Wishire is a full-stack digital gift website builder for sending interactive celebration experiences across 7 occasions (Birthday, Anniversary, Valentine's Day, Girlfriend/Boyfriend Day, Thadingyut, and Thingyan). Creators use a guided 9-step studio with anonymous start and account claiming to customize chapters, media, songs, themes, and gift challenges, then share a private /w/[slug] link or custom QR code.",
    contributions: [
      "Architected and authored the full Next.js 16 App Router codebase, Prisma PostgreSQL schema, API routes, and Vercel deployment across 214 commits.",
      "Built the 9-step creator studio with non-linear step navigation, per-step validation, 400ms debounced autosave, owner-only draft preview mode, and downloadable SVG/PNG heart & classic QR codes.",
      "Implemented the recipient experience pipeline with 14 occasion templates, 3 flow modes (Click-Through, Scroll, Interactive Hub), flip-page photo albums, YouTube turntable playback, timelines, and birthdate fun facts.",
      "Engineered zero-friction Supabase authentication supporting anonymous guest drafts, email magic-link OTP, and Google OAuth account claiming without orphaning drafts.",
      "Designed server-authoritative gift unlock challenges, weighted crypto-RNG prize draws with HMAC-SHA256 signed verification tickets, and two-way live sync between creator and recipient tabs.",
    ],
    features: [
      "Guided 9-step builder with debounced autosave, theme color overrides, and validated media uploads",
      "3 interactive layout modes with animated letters, flip-page galleries, YouTube turntable, and timelines",
      "Gated unlocks (Tap, PIN, Trivia, Heart-Catch) plus Spin-the-Wheel & Mystery Box games with verifiable proof tickets",
      "Bilingual UI defaulting to Myanmar (my) with instant persisted English (en) switching and light/dark themes",
      "Two-way real-time sync via Supabase Realtime Broadcast, BroadcastChannel, and revalidatePath",
    ],
    challenges: [
      "Anti-cheat server verification: Moved trivia validation, heart-catch elapsed-time checks, and prize selection strictly server-side using crypto.randomBytes and timingSafeEqual HMAC-SHA256 tokens backed by RewardProof counts.",
      "Non-disruptive live sync: Combined non-blocking Supabase Realtime broadcasts, 60ms debounced BroadcastChannel coalescing, and compact version tokens so updates propagate without interrupting active chapters or audio.",
      "Anonymous-to-claimed auth edge cases: Guarded ensureUser() against minting fresh guest sessions during transient errors and preserved Prisma unique constraints when anonymous users lack email addresses.",
    ],
    metrics: [
      { label: "Commits", value: "214" },
      { label: "Templates", value: "14" },
      { label: "Test Files", value: "39" },
    ],
    techStack: {
      frontend: ["Next.js 16 (App Router)", "React 19", "TypeScript", "Zod 4"],
      styling: ["Tailwind CSS v4", "Base UI", "Motion", "Lucide React"],
      backend: ["PostgreSQL", "Prisma 6", "Supabase Auth & Storage", "Supabase Realtime", "HMAC-SHA256"],
      tooling: ["Vercel", "Vitest", "Testing Library", "ESLint 9"],
    },
    tags: ["Next.js", "TypeScript", "Prisma", "Supabase", "Tailwind"],
    links: {
      github: "https://github.com/shinnThantKyaw/TheWishire",
      live: "https://the-wishire.vercel.app",
    },
    orientation: "landscape",
    coverImages: ["/images/wishire/landing.jpg"],
    screenshots: [
      {
        src: "/images/wishire/landing.jpg",
        alt: "Wishire bilingual landing page",
        caption: "Bilingual landing page with instant Myanmar / English switch and dark mode toggle",
      },
      {
        src: "/images/wishire/dashboard.jpg",
        alt: "Wishire creator studio dashboard",
        caption: "Creator studio dashboard for managing digital gift drafts and occasions",
      },
      {
        src: "/images/wishire/publish.jpg",
        alt: "Wishire publish and QR code sharing screen",
        caption: "Publish screen with private link sharing and downloadable custom QR codes",
      },
    ],
  },
  {
    id: "the-chosen-one",
    title: "The Chosen One",
    subtitle: "Truth or Dare Multi-Touch Roulette PWA",
    year: "2026",
    type: "team",
    teamSize: 6,
    status: "Deployed",
    pitch:
      "A share-the-phone PWA party game using multi-touch roulette to pick Truth or Dare players in Myanmar.",
    roleTitle: "Lead Frontend Developer (Game Flow, Audio & State)",
    overview:
      "The Chosen One is a client-side, share-the-phone party game PWA designed for groups of 2–10 friends, couples, or families in Myanmar. Players place their fingers on the screen, a spinning roulette selects one player with optional no-repeat protection, and that player picks from a 3D-flipping grid of 399 localized Burmese Truth or Dare cards with confetti celebrations and custom audio.",
    contributions: [
      "Largest contributor in a 6-person team (158 of 281 commits), building the multi-touch roulette engine (useMultiTouch) with native touch.identifier listeners, 2s auto-start ring, and desktop click fallback.",
      "Implemented the custom Web Audio API SFX engine (12 preloaded sounds, deduplicated buffer decoding, BASE_URL-safe paths) and crossfading HTML5 Audio BGM manager with global first-gesture unlock.",
      "Authored core GameContext reducer actions, Setup, Onboarding, PlayerSelected (coin flip + timer guards), CardReveal, and no-repeat selection logic with unit tests.",
      "Added the crash-recovering ErrorBoundary, PWA install prompt hook (with iOS hint), full Myanmar UI translation pass, smooth AnimatePresence transitions, and Open Graph metadata.",
    ],
    features: [
      "Multi-touch finger roulette supporting 2–10 players with QR desktop-to-mobile handoff",
      "5×2 face-down card grid with 3D flip reveal across 399 Burmese cards (4 packs × 3 difficulties)",
      "12 preloaded Web Audio SFX & 3 crossfading phase-mapped BGM tracks with independent toggles",
      "Installable offline-ready PWA with safe tap-to-reload update toast during active rounds",
      "Swipeable onboarding walkthrough, optional 30s SVG ring timer, and confetti voting flow",
    ],
    challenges: [
      "Stable multi-touch identity: Keying active touches by touch.identifier inside a useRef<Map> with { passive: false } listeners prevented index shifting when players lifted fingers mid-round.",
      "Browser autoplay & subpath assets: Resolved audio URLs against import.meta.env.BASE_URL for /team-08-app/ hosting and shared a single AudioContext unlocked on first user gesture.",
      "Safe timers & PR collaboration: Guarded against stale closures and double-dispatches with refs/cleanup handlers while resolving merge conflicts across parallel teammate PRs.",
    ],
    metrics: [
      { label: "My Commits", value: "158 / 281" },
      { label: "Burmese Cards", value: "399" },
      { label: "Team Size", value: "6 Devs" },
    ],
    techStack: {
      frontend: ["React 19", "TypeScript 6", "Context + useReducer", "Web Audio API"],
      styling: ["Tailwind CSS v4 (OKLCH)", "Motion", "Lucide React", "canvas-confetti"],
      backend: ["Frontend-only PWA", "localStorage", "Workbox Service Worker"],
      tooling: ["Vite 8", "Vitest", "Testing Library", "GitHub Actions", "GitHub Pages"],
    },
    tags: ["React", "TypeScript", "PWA", "Web Audio", "Motion"],
    links: {
      github: "https://github.com/vibe-code-tours/team-08-app",
      live: "https://vibecode.tours/team-08-app/",
    },
    orientation: "portrait",
    coverImages: [
      "/images/the-chosen-one/screen-05.jpg",
      "/images/the-chosen-one/screen-01.jpg",
      "/images/the-chosen-one/screen-08.jpg",
    ],
    screenshots: [
      {
        src: "/images/the-chosen-one/screen-01.jpg",
        alt: "The Chosen One start screen",
        caption: "Neon start screen with animated tagline and Burmese CTA",
      },
      {
        src: "/images/the-chosen-one/screen-02.jpg",
        alt: "The Chosen One onboarding screen",
        caption: "Quick onboarding flow explaining pass-and-play gameplay",
      },
      {
        src: "/images/the-chosen-one/screen-03.jpg",
        alt: "The Chosen One game pack setup",
        caption: "Pack and difficulty setup with localized Myanmar options",
      },
      {
        src: "/images/the-chosen-one/screen-04.jpg",
        alt: "The Chosen One setup controls",
        caption: "Round timer and no-repeat player configuration",
      },
      {
        src: "/images/the-chosen-one/screen-05.jpg",
        alt: "Multi-touch finger selection screen",
        caption: "Simultaneous multi-touch tracking with glowing player rings and countdown",
      },
      {
        src: "/images/the-chosen-one/screen-06.jpg",
        alt: "Player selected screen",
        caption: "Selected player picks Truth, Dare, or Random coin flip",
      },
      {
        src: "/images/the-chosen-one/screen-07.jpg",
        alt: "Card selection grid",
        caption: "Face-down 5×2 card grid ready for 3D flip reveal",
      },
      {
        src: "/images/the-chosen-one/screen-08.jpg",
        alt: "Revealed Truth card with timer",
        caption: "Revealed challenge card with circular SVG countdown timer",
      },
      {
        src: "/images/the-chosen-one/screen-09.jpg",
        alt: "Challenge voting screen",
        caption: "Group voting screen for Fail, Pass, or Excellent results",
      },
      {
        src: "/images/the-chosen-one/screen-10.jpg",
        alt: "Next round celebration",
        caption: "Round transition with score feedback and next-round prompt",
      },
      {
        src: "/images/the-chosen-one/screen-11.jpg",
        alt: "Settings and audio controls",
        caption: "Floating settings overlay for SFX, music, and PWA install",
      },
    ],
  },
  {
    id: "nest-flow",
    title: "Nest Flow",
    subtitle: "Utility & Property Management Dashboard",
    year: "2025",
    type: "team",
    teamSize: 9,
    status: "Completed (Local)",
    pitch:
      "A centralized dashboard helping housing managers handle tenants, rooms, contracts, utility billing, invoices, and maintenance requests.",
    roleTitle: "Frontend Developer (Tenants, Billing, Invoices & Contracts)",
    overview:
      "Nest Flow is a team-built property and utility management dashboard designed for housing development managers to administer units, tenants, contracts, monthly bills, invoices, meter units, and customer support tickets. It pairs lazy-loaded feature modules with Redux Toolkit for table/query UI state, TanStack Query for server caching, and an Express.js REST API with automatic token refresh.",
    contributions: [
      "Built the full Tenant Management module (CRUD & details pages) with reusable form sections, Zod validation (phone format, Myanmar NRC regex, nullable fields), and dynamic add/remove occupant rows (68 commits across the repo).",
      "Developed the Tenant Activity History page merging billing, support, and contract histories into filterable HeroUI tabs with defensive adapters and empty-state cards.",
      "Delivered Billing & Invoices workflows including auto-generate billing mutations, billing detail modals, receipt sending, and client-side receipt-style PDF exports via @react-pdf/renderer.",
      "Integrated Dashboard KPI/chart APIs and refactored Contract History services, hooks, and Redux slices across the shared DataTable architecture.",
      "Fixed accessibility (aria-label) warnings, dark-mode contrast and table alignment issues, breadcrumbs, and cross-module TypeScript build errors.",
    ],
    features: [
      "Cookie-based JWT auth with protected layout redirects and Axios 401 refresh-token retry",
      "Lazy-loaded KPI analytics dashboard with Recharts visualizations for revenue, rooms, and tickets",
      "Reusable server-paginated TanStack Table wrapper with skeleton loading, search, and status filters",
      "One-click monthly bill generation, send-receipt workflow, and browser PDF invoice/contract downloads",
      "Complete operations suite: Rooms, Utility Units, Contracts, User Management, and Support Tickets",
    ],
    challenges: [
      "Coordinating hybrid state: Split UI pagination/search state in Redux Toolkit slices from cached API state in TanStack Query, keeping invalidation keys synced across linked views like Billing and Invoices.",
      "Backend contract mismatches & validation: Adapted UI defensively when an activity endpoint returned a single object instead of an array, and handled complex Myanmar NRC / nullable occupant Zod transforms.",
      "Large-team Git workflow: Collaborated across 9 contributors and 41 merged PRs with PR templates, shared DataTable migrations, and regular conflict resolution.",
    ],
    metrics: [
      { label: "My Commits", value: "68" },
      { label: "Merged PRs", value: "41" },
      { label: "Team Size", value: "9 Devs" },
    ],
    techStack: {
      frontend: ["React 19", "TypeScript", "React Router 7", "Redux Toolkit", "TanStack Query v5", "TanStack Table v8", "React Hook Form + Zod"],
      styling: ["Tailwind CSS v4", "HeroUI v2", "Recharts", "@react-pdf/renderer", "Framer Motion"],
      backend: ["Consumed Express.js REST API", "JWT Cookies + Refresh Flow"],
      tooling: ["Vite 7", "ESLint 9", "PR Template & Guidelines"],
    },
    tags: ["React", "TypeScript", "Redux Toolkit", "TanStack Query", "Recharts"],
    links: {
      github: "https://github.com/one-project-one-month/React-Utility-Management-System-Dashboard",
    },
    orientation: "landscape",
    coverImages: ["/images/nest-flow/dashboard.jpg"],
    screenshots: [
      {
        src: "/images/nest-flow/dashboard.jpg",
        alt: "Nest Flow analytics dashboard",
        caption: "Admin analytics dashboard displaying revenue line chart and contract type breakdown",
      },
      {
        src: "/images/nest-flow/billing.jpg",
        alt: "Nest Flow billing management table",
        caption: "Server-paginated billing list with filters, status badges, and auto-generate action",
      },
      {
        src: "/images/nest-flow/invoices.jpg",
        alt: "Nest Flow invoices list",
        caption: "Invoices module tracking paid and pending utility bills across tenants",
      },
      {
        src: "/images/nest-flow/invoice-details.jpg",
        alt: "Nest Flow invoice details and PDF export",
        caption: "Invoice detail view with itemized charges and client-side PDF export",
      },
      {
        src: "/images/nest-flow/login.jpg",
        alt: "Nest Flow admin login page",
        caption: "Validated login screen connected to cookie-based JWT authentication",
      },
    ],
  },
  {
    id: "wazanerlingara",
    title: "Wazanerlingara",
    subtitle: "Imposter Who? Offline Party Game PWA",
    year: "2026",
    type: "team",
    teamSize: 8,
    status: "Deployed",
    pitch:
      "Burmese-first pass-and-play social deduction PWA helping friend groups run offline imposter games seamlessly.",
    roleTitle: "Frontend Developer (Core Game Flow, PWA & Logic)",
    overview:
      "Wazanerlingara is a Burmese-first social deduction party game built for 3–15 friends playing on a single shared device, with both word-based and question-based rounds. Inside a multi-package monorepo (web client, Expo mobile, NestJS & AI prototypes), the React PWA handles onboarding, setup, timed role reveals, discussion timers, turn-by-turn voting, and result screens completely offline.",
    contributions: [
      "Built the timed pass-and-play role reveal experience (52 commits across 8 contributors) with a 10s countdown bar, blur-overlay reveal gate, animejs 3D rotateY card flips, keyboard accessibility, and exit confirmation modal.",
      "Configured vite-plugin-pwa with Workbox precaching (20 MB limit), app manifest, and auto-updating service worker; migrated assets into bundled TypeScript modules for reliable offline caching.",
      "Expanded the dataset to 114 words, 48 questions, and 103 imported images across 12 categories, and implemented weighted imposter selection plus non-repeating prompt logic.",
      "Improved multi-imposter turn-by-turn voting (selection caps, self-vote exclusion, tally tracking) and win-condition evaluation, and managed feature/develop PR merges.",
    ],
    features: [
      "Complete 3–15 player pass-and-play loop with Burmese-first UI, numerals, and Word/Question modes",
      "Dual discussion timers (turn-by-turn and total duration) plus preloaded Web Audio SFX & BGM",
      "Offline-ready PWA with progress-bar asset preloader and Workbox precaching",
      "Anti-repeat weighting (0.3 vs 1.0) and anti-peek blur overlay with 3s inter-player handoff",
      "Zustand persisted configuration across mobile, tablet, and desktop layouts",
    ],
    challenges: [
      "Offline media caching in a PWA: Converting word data and 103 image imports into a bundled TypeScript module and tuning Workbox cache limits ensured every asset worked offline.",
      "Privacy-safe reveal state: Synchronizing the 10s auto-confirm timer, CSS progress-bar reset, animejs card flip, blur overlay, and 3s handoff without leaking the next player's role.",
      "Weighted sampling & multi-imposter voting: Implementing weighted without-replacement selection and coordinating parallel web/mobile branches with 8 teammates.",
    ],
    metrics: [
      { label: "My Commits", value: "52" },
      { label: "Offline Prompts", value: "162" },
      { label: "Team Size", value: "8 Devs" },
    ],
    techStack: {
      frontend: ["React 19", "TypeScript 5.9", "React Router 7", "Zustand 5"],
      styling: ["Tailwind CSS v4", "animejs 4", "Burmese Custom Font", "Web Audio SFX"],
      backend: ["Offline-first PWA", "localStorage", "Workbox Precaching"],
      tooling: ["Vite 7", "vite-plugin-pwa", "Biome 2.4", "Husky", "GitHub Actions"],
    },
    tags: ["React", "TypeScript", "Zustand", "PWA", "Tailwind"],
    links: {
      github: "https://github.com/one-project-one-month/wazanerlingara",
      live: "https://wazanerlingara.vercel.app",
      liveSecondary: "https://wazanerlingara.one-project-one-month.com",
    },
    orientation: "portrait",
    coverImages: [
      "/images/wazanerlingara/screen-03.jpg",
      "/images/wazanerlingara/screen-01.jpg",
      "/images/wazanerlingara/screen-05.jpg",
    ],
    screenshots: [
      {
        src: "/images/wazanerlingara/screen-01.jpg",
        alt: "Wazanerlingara home screen",
        caption: "Burmese-first home screen with detective artwork and bold game controls",
      },
      {
        src: "/images/wazanerlingara/screen-02.jpg",
        alt: "Wazanerlingara game setup",
        caption: "Player count, mode, and themed category configuration",
      },
      {
        src: "/images/wazanerlingara/screen-03.jpg",
        alt: "Blurred role reveal card",
        caption: "Anti-peek blurred role card with 10-second reveal timer bar",
      },
      {
        src: "/images/wazanerlingara/screen-04.jpg",
        alt: "Role card revealed state",
        caption: "Word/clue role state displayed with custom handwritten Burmese typography",
      },
      {
        src: "/images/wazanerlingara/screen-05.jpg",
        alt: "Imposter card reveal",
        caption: "Imposter reveal card with optional hint to keep rounds exciting",
      },
      {
        src: "/images/wazanerlingara/screen-06.jpg",
        alt: "Discussion and timer screen",
        caption: "Discussion countdown guiding turn-by-turn player conversation",
      },
      {
        src: "/images/wazanerlingara/screen-07.jpg",
        alt: "Voting and result screen",
        caption: "Voting and round evaluation supporting multiple imposters",
      },
    ],
  },
  {
    id: "dream-stay",
    title: "Dream Stay",
    subtitle: "Hotel Booking Management Admin Portal",
    year: "2025",
    type: "team",
    teamSize: 3,
    status: "In Progress",
    pitch:
      "Admin portal helping hotel staff manage rooms, bookings, guests, extra charges, invoices, and promotional coupons.",
    roleTitle: "Frontend Developer (Rooms, Coupons & Shared UI)",
    overview:
      "Dream Stay is a React and TypeScript admin dashboard built by a 3-person team for hotel staff to manage daily operations across Dashboard, User Lists, Rooms, Coupon Lists, and Bookings. It integrates a hosted REST API with custom TanStack Query hooks, reusable shadcn/ui components, Zod-validated forms, and Cloudinary media storage.",
    contributions: [
      "Built the Rooms Management module (41 commits, 5 PR merges) with full CRUD, multi-dropdown filtering, inline status updates, up to 4 Cloudinary image uploads, and @dnd-kit/core drag-and-drop Featured Rooms curation.",
      "Delivered the Coupons Management module featuring searchable/paginated tables, Zod-validated creation dialogs, and a searchable user combobox using cmdk and Radix Popover.",
      "Created shared form wrappers, action/filter dropdowns, confirmation dialogs, Lottie loading screens, image upload previews, and styled Sonner toast utilities.",
      "Refactored login/layout token gating, fixed coupon pagination, configured Vercel SPA rewrites, and managed team integration via PR reviews.",
    ],
    features: [
      "Drag-and-drop room curation between Featured and All Other Rooms with DragOverlay and PATCH persistence",
      "Multi-image Cloudinary uploads (up to 4 photos per room) with instant previews and removal",
      "Searchable, paginated bookings table with extra-charge updates and itemized receipt modals",
      "User and coupon administration with searchable combobox selection and delete confirmations",
      "Collapsible sidebar shell, live stat cards, Chart.js visualizations, and Lottie loading screen",
    ],
    challenges: [
      "Radix Popover layering inside dialogs: Resolved focus and positioning conflicts when nesting a searchable cmdk Popover inside a Radix Dialog by writing a custom non-portal Popover wrapper.",
      "Drag-and-drop sync with stringified API payloads: Kept local featured/other room lists synced with PATCH mutations and TanStack Query invalidation while safely parsing JSON-encoded backend image fields.",
      "Dependency conflict resolution: Collaborated cleanly across 10 PRs and replaced conflicting third-party date-picker packages with a lightweight native date input.",
    ],
    metrics: [
      { label: "My Commits", value: "41" },
      { label: "Team Size", value: "3 Devs" },
      { label: "Modules", value: "5 Views" },
    ],
    techStack: {
      frontend: ["React 19", "TypeScript", "React Router 6", "TanStack Query v5", "React Hook Form + Zod", "@dnd-kit/core"],
      styling: ["Tailwind CSS v4", "shadcn/ui (Radix)", "Chart.js", "Sonner", "Lottie"],
      backend: ["Hosted REST API", "Bearer Auth Interceptor", "Cloudinary Uploads"],
      tooling: ["Vite 6", "ESLint 9", "Vercel Config"],
    },
    tags: ["React", "TypeScript", "shadcn/ui", "dnd-kit", "Cloudinary"],
    links: {
      github: "https://github.com/one-project-one-month/Hotel-Booking-Management-System-Admin-React",
    },
    orientation: "landscape",
    coverImages: ["/images/dream-stay/dashboard.jpg"],
    screenshots: [
      {
        src: "/images/dream-stay/dashboard.jpg",
        alt: "Dream Stay hotel admin dashboard",
        caption: "Overview dashboard with stat cards and Chart.js booking & user visualizations",
      },
      {
        src: "/images/dream-stay/rooms.jpg",
        alt: "Dream Stay rooms management with drag and drop",
        caption: "Rooms management view with search, filters, and Featured Rooms drag-and-drop curation",
      },
      {
        src: "/images/dream-stay/room-details.jpg",
        alt: "Dream Stay room details gallery",
        caption: "Room detail view displaying Cloudinary-hosted image gallery and amenities",
      },
      {
        src: "/images/dream-stay/coupons.jpg",
        alt: "Dream Stay coupons management table",
        caption: "Coupons administration table with code search, pagination, and creation modal",
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend Core",
    items: [
      "React 19",
      "Next.js (App Router)",
      "TypeScript",
      "JavaScript (ES2022+)",
      "HTML5 & Semantic UI",
      "React Router",
    ],
  },
  {
    category: "State, Data & Forms",
    items: [
      "TanStack Query",
      "Redux Toolkit",
      "Zustand",
      "TanStack Table",
      "React Hook Form",
      "Zod Validation",
    ],
  },
  {
    category: "Styling, Motion & UI",
    items: [
      "Tailwind CSS",
      "Framer Motion",
      "shadcn/ui & Radix",
      "HeroUI",
      "Recharts & Chart.js",
      "Responsive Design",
    ],
  },
  {
    category: "Backend Basics & Workflow",
    note: "Comfortable across the wire",
    items: [
      "REST API Integration",
      "Node.js / Express basics",
      "PostgreSQL & Prisma",
      "Supabase (Auth/Storage/RT)",
      "Git, PRs & GitHub Actions",
      "Vitest & Testing Library",
    ],
  },
];

export const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    year: "2026",
    title: "Wishire — HMAC Reward Verifier",
    type: "Solo",
    builtWith: ["Next.js Route Handlers", "Node crypto", "Prisma"],
    note: "Server-authoritative prize draw & signed proof ticket verification endpoint inside Wishire.",
    github: "https://github.com/shinnThantKyaw/TheWishire",
    live: "https://the-wishire.vercel.app",
  },
  {
    year: "2026",
    title: "Multi-Touch Roulette Hook",
    type: "Team",
    builtWith: ["TypeScript", "Native Touch Events", "Refs"],
    note: "Reusable hook tracking 2–10 simultaneous fingers by touch.identifier with desktop click fallback.",
    github: "https://github.com/vibe-code-tours/team-08-app",
    live: "https://vibecode.tours/team-08-app/",
  },
  {
    year: "2026",
    title: "Web Audio SFX & BGM Engine",
    type: "Team",
    builtWith: ["Web Audio API", "HTML5 Audio", "React"],
    note: "Preloaded 12-SFX buffer cache with first-gesture unlock and smooth crossfading phase music.",
    github: "https://github.com/vibe-code-tours/team-08-app",
    live: "https://vibecode.tours/team-08-app/",
  },
  {
    year: "2025",
    title: "Client-Side Receipt PDF Generator",
    type: "Team",
    builtWith: ["@react-pdf/renderer", "React", "TypeScript"],
    note: "Instant in-browser receipt and contract PDF downloads built for Nest Flow.",
    github: "https://github.com/one-project-one-month/React-Utility-Management-System-Dashboard",
  },
  {
    year: "2025",
    title: "Non-Portal Combobox Wrapper",
    type: "Team",
    builtWith: ["Radix Popover", "cmdk", "Tailwind"],
    note: "Workaround eliminating focus & z-index conflicts for searchable dropdowns nested inside modals.",
    github: "https://github.com/one-project-one-month/Hotel-Booking-Management-System-Admin-React",
  },
];
