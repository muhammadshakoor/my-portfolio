export type Project = {
  slug: string;
  emoji: string;
  title: string;
  sub: string;
  desc: string;
  tags: string[];
  cat: string;
  color: string;
  bg: string;
  border: string;
  featured: boolean;
  /** Card/hero visual under /public/projects. Real screenshot where the product
   *  is publicly reachable, designed cover art otherwise. Falls back to the
   *  emoji browser frame when absent. */
  image?: string;
  /** Crop anchor. Cover art is centre-composed, so it defaults to "center";
   *  screenshots put their content up top and need "top". Wrong anchor slices
   *  the title off in the short grid-card thumbnails. */
  imageAnchor?: "top" | "center";
  /** Omitted when the repository is private — better than linking to a 404. */
  github?: string;
  live: string;
  caseStudy: {
    role: string;
    /** Omitted when the real dates aren't known — better than a guessed year. */
    timeline?: string;
    /** Set on team projects so the page states team size up front. */
    team?: string;
    /** Credit line for forked/derived work. */
    basedOn?: string;
    overview: string[];
    /** My specific scope on a team project — deliberately narrower than the
     *  feature list above, which describes the product as a whole. */
    contributions?: string[];
    challenges: { title: string; detail: string }[];
    outcomes: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "entellica",
    emoji: "⚙️",
    title: "Entellica AI",
    sub: "Enterprise AI-Agent Orchestration Platform",
    desc: "A visual, node-based builder where non-engineers compose LLM workflows, paired with an operator console for running agents and an admin portal for governance. Built by a team of 9 on top of the open-source Langflow, with a large custom layer for permissions, token budgets, and policy-checked database access.",
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "React Flow", "Zustand", "Python", "Docker"],
    cat: "AI/ML",
    color: "#6C3CF5",
    bg: "rgba(108,60,245,0.1)",
    border: "rgba(108,60,245,0.22)",
    featured: true,
    image: "/projects/entellica-showcase.jpg",
    // Real screenshot (Workflow Studio) framed on a branded 16:10 backdrop.
    // Repository is private — no source link rather than a dead one.
    live: "https://entellica.online",
    caseStudy: {
      role: "Frontend / UI Contributor — Blutech Consulting",
      timeline: "May 2026 — July 2026 (active)",
      team: "9 contributors · 155 commits",
      basedOn:
        "Built on the open-source langflow-ai/langflow (v1.9.1), rebranded across user-visible surfaces and extended with a custom feature layer of roughly 58,700 added lines across 605 files.",
      overview: [
        "Entellica is an enterprise AI-agent orchestration platform: a drag-and-drop canvas where non-engineers compose LLM workflows, an operator console for running and monitoring those agents, and an admin portal for governance. It began as a fork of the open-source Langflow and grew a substantial custom layer on top.",
        "The product surface splits in two. The flow editor stays close to upstream Langflow, while a second surface at /operations layers on a workspace shell, agent library, live run view, and data-connector management — so operators can run agents without ever opening the graph editor. Behind both sits a governance layer: centrally managed provider credentials, per-user model allow/deny lists, and token budgets enforced at request time.",
        "This was a team project of nine contributors. My own scope was the frontend/UI layer; the feature set described here is the product as a whole, not a list of what I personally wrote.",
      ],
      // NOTE: Awaiting Muhammad's specific contribution bullets before this
      // renders — the section is hidden while empty rather than guessed at.
      challenges: [
        {
          title: "SQL access policy enforced at the AST level",
          detail:
            "Agents can query 10 external database types — PostgreSQL, MySQL, SQL Server, Oracle, SQLite, Snowflake, Hive, Redshift, ClickHouse, BigQuery. Every query is parsed with sqlglot before execution and checked against a per-connection policy: read-only enforcement, statement/schema/table allowlists, and row caps. Parsing the actual syntax tree, rather than pattern-matching strings, is what closes off both injection and privilege escalation through a user-facing query endpoint. A connection with no policy attached falls back to a safe read-only default, so the endpoint is never an open SQL shell.",
        },
        {
          title: "Dynamic model registry replacing hardcoded lists",
          detail:
            "A model_definition table sources models three ways — built-in, auto-discovered from provider APIs, and admin-added — across OpenAI, Anthropic, Google, Ollama, watsonx, DeepSeek, xAI, and HuggingFace. Admins get full CRUD and per-provider sync, and the catalog is cached for 60 seconds with a fallback to static constants when the database is unreachable, so provider changes never require a redeploy.",
        },
        {
          title: "Live agent monitoring over Server-Sent Events",
          detail:
            "A single SSE stream broadcasts per-flow execution events — token counts, vertex completion, errors, and build lifecycle — to a real-time dashboard, with multiple subscribers able to watch the same run concurrently.",
        },
        {
          title: "Alembic migrations against a shared Postgres instance",
          detail:
            "Nine developers running migrations against one shared database is a recipe for corrupted revision graphs. The fix combined advisory locks and deadlock retries at runtime with an automated revision-graph checker in pre-commit that fails the commit on duplicate revision IDs or multiple heads.",
        },
        {
          title: "Keeping a large fork mergeable with upstream",
          detail:
            "Carrying roughly 59,000 lines of custom code on a fast-moving open-source base means every upstream release is a potential conflict. Custom work was kept in separable modules and new surfaces wherever possible, rather than threaded through files upstream edits frequently.",
        },
      ],
      outcomes: [
        "Operator console, admin portal, and agent APIs total ~24,000 lines across 77 files",
        "Every external database query parsed and policy-checked before it executes",
        "Provider credentials centrally managed, so end users never handle API keys",
        "Token budgets enforced per user at request time, with HTTP 429 on breach",
      ],
    },
  },
  {
    slug: "stc-pl-forecasting",
    emoji: "📈",
    title: "STC P&L Forecasting",
    sub: "Enterprise Finance Dashboard",
    desc: "Enterprise finance dashboard for Saudi Telecom Company — 12-month P&L forecasts across Consumer, Business, Wholesale & stc Pay, with LDAP sign-in and RBAC for 500+ production users. Built at Blutech Consulting.",
    tags: ["React", "TypeScript", "Redux", "Node.js", "SQL Server", "LDAP"],
    cat: "Enterprise",
    color: "#e84a2a",
    bg: "rgba(232,74,42,0.07)",
    border: "rgba(232,74,42,0.18)",
    featured: true,
    image: "/projects/stc-pl-forecasting-showcase.jpg",
    // Forecast grid with edited drivers, plus the submit-for-review dialog.
    // Client repository is private.
    live: "#",
    caseStudy: {
      role: "Full Stack Developer — Blutech Consulting",
      timeline: "2025 — Present",
      overview: [
        "STC Bahrain needed a single place to manage monthly profit & loss forecasts across four business segments: Consumer, Business, Wholesale, and stc Pay. Before this tool, forecasting lived in disconnected spreadsheets that were slow to consolidate and easy to break.",
        "I work across the stack: a React + Redux + TypeScript frontend with a 12-month P&L calendar view of historical actuals and future forecasts, and a Node.js/Express + SQL Server backend with Active Directory/LDAP authentication and per-segment RBAC for 500+ production users. The backend also integrates with a PySpark forecasting pipeline that processes 2,000+ revenue driver datasets.",
      ],
      challenges: [
        {
          title: "Data-dense editable grids",
          detail:
            "Finance users expect spreadsheet-grade editing — keyboard navigation, bulk paste, and instant validation — inside a browser. We built virtualised grid views that stay responsive with thousands of cells.",
        },
        {
          title: "Multi-segment consistency",
          detail:
            "Each segment has its own cost structure but rolls up into one P&L. The UI had to keep totals, allocations, and cross-segment rules consistent as users edit.",
        },
        {
          title: "Enterprise review workflow",
          detail:
            "Forecasts move through a submission and approval state machine — Draft → Submitted → Approved or Returned. The interface surfaces who changed what, and locks data at each approval gate.",
        },
        {
          title: "Enterprise identity and access",
          detail:
            "Users sign in with their corporate Active Directory accounts over LDAP, and role-based access is scoped per business segment, so each team sees and edits only its own forecasts.",
        },
      ],
      outcomes: [
        "Replaced spreadsheet-based consolidation with a single source of truth",
        "Monthly forecast cycle became faster and auditable across 4 segments",
        "LDAP sign-in and per-segment RBAC for 500+ production users",
      ],
    },
  },
  {
    slug: "bank-lead-generation",
    emoji: "🗺️",
    title: "Lead Generation for Banks",
    sub: "Map-Based Field Agent Platform",
    desc: "Field agent platform for a major bank — an interactive map displays nearby businesses, agents tap to generate leads and log visits for account opening pitches. Multi-level hierarchy: Branch, Region, Group, and Head levels, each with role-specific dashboards, lead favourites, and visit status tracking. Built at Blutech Consulting.",
    tags: ["React", "TypeScript", "Node.js", "Express", "Google Maps", "PostgreSQL"],
    cat: "Enterprise",
    color: "#0369a1",
    bg: "rgba(3,105,161,0.07)",
    border: "rgba(3,105,161,0.18)",
    featured: true,
    image: "/projects/bank-lead-generation-showcase.jpg",
    // Recreated UI (the client app is private, so no real screenshot can be
    // published): territory map with status pins, nearby-business list, and the
    // agent's phone view, framed like the STC and Entellica showcases.
    // Client repository is private.
    live: "#",
    caseStudy: {
      role: "Full Stack Developer — Blutech Consulting",
      timeline: "2025 — Present",
      overview: [
        "A major bank wanted its field agents to stop working from printed lists and start generating leads on the ground. The platform puts an interactive map in agents' hands: nearby businesses appear as pins, and one tap creates a lead and logs a visit for an account-opening pitch.",
        "The system mirrors the bank's real org chart — Branch, Region, Group, and Head levels — so every manager sees dashboards scoped to their own territory, with lead favourites and visit status tracking at each level.",
      ],
      challenges: [
        {
          title: "Map performance with dense business data",
          detail:
            "City centres can have hundreds of businesses in one viewport. Marker clustering and viewport-based fetching keep the Google Maps experience smooth on mid-range phones agents actually carry.",
        },
        {
          title: "Four-level role hierarchy",
          detail:
            "Branch, Region, Group, and Head each need different data scopes and actions. We modelled this as role-based access on the API plus role-specific dashboard views, so one codebase serves the whole hierarchy.",
        },
        {
          title: "Visit lifecycle tracking",
          detail:
            "A lead moves from spotted on the map → visited → pitched → converted. The status model had to be simple enough for agents in the field and rich enough for management reporting.",
        },
      ],
      outcomes: [
        "Agents generate and log leads directly from an interactive map",
        "Role-scoped dashboards for all four management levels",
        "Visit tracking gives management real pipeline visibility",
      ],
    },
  },
  {
    slug: "cosmetics-store",
    emoji: "💎",
    title: "Cosmetics Store",
    sub: "E-Commerce Platform",
    desc: "End-to-end e-commerce with product catalog, shopping cart, Stripe payments, order tracking, and admin dashboard. JWT auth with RBAC.",
    tags: ["React", "Node.js", "PostgreSQL", "TypeScript", "Stripe"],
    cat: "Full Stack",
    color: "#c026d3",
    bg: "rgba(192,38,211,0.07)",
    border: "rgba(192,38,211,0.18)",
    featured: true,
    image: "/projects/cosmetics-store-showcase.jpg",
    // Same framed-screenshot treatment as Entellica.
    live: "https://cosmetics-store-g8nt.vercel.app/",
    caseStudy: {
      role: "Full Stack Developer — Personal Project",
      overview: [
        "A complete e-commerce platform for a cosmetics storefront: product catalog with categories and search, shopping cart, Stripe checkout, order tracking for customers, and an admin dashboard for inventory and order management.",
        "Built on PostgreSQL with a typed Node.js API and a React storefront, with JWT authentication and role-based access separating customers from store admins.",
      ],
      challenges: [
        {
          title: "Payment integrity with Stripe",
          detail:
            "Orders are only confirmed when Stripe webhooks verify payment — the client is never trusted with payment state. Failed and abandoned payments leave inventory untouched.",
        },
        {
          title: "Inventory consistency",
          detail:
            "Stock is decremented transactionally at order confirmation, preventing oversells when two customers buy the last item at the same time.",
        },
        {
          title: "Admin operations",
          detail:
            "The admin dashboard covers product CRUD, stock management, and order fulfilment — designed so a non-technical store owner can run the shop alone.",
        },
      ],
      outcomes: [
        "Full storefront-to-fulfilment flow with secure Stripe payments",
        "Transactional inventory prevents overselling",
        "Self-serve admin dashboard for non-technical staff",
      ],
    },
  },
  {
    slug: "smart-guest",
    emoji: "🏨",
    title: "Smart Guest",
    sub: "Hotel Management System",
    desc: "Role-based hotel management system for Guests, Staff, and Admins — full booking lifecycle, service requests with staff assignment, and an admin analytics dashboard. bcrypt + session auth on a 3NF SQLite schema.",
    tags: ["Node.js", "Express", "SQLite", "JavaScript", "HTML", "CSS"],
    cat: "Full Stack",
    color: "#5B3CF5",
    bg: "rgba(91,60,245,0.08)",
    border: "rgba(91,60,245,0.18)",
    featured: false,
    image: "/projects/smart-guest-showcase.jpg",
    github: "https://github.com/muhammadshakoor/smart-guest-hotel",
    live: "#",
    caseStudy: {
      role: "Full Stack Developer — Personal Project",
      overview: [
        "Smart Guest is a role-based hotel management system with three roles — Guest, Staff, and Admin. Guests book rooms and raise service requests, staff work the requests assigned to them, and admins oversee operations through an analytics dashboard.",
        "I built the whole stack: a Node.js + Express server, a SQLite database normalised to third normal form, and a plain HTML/CSS/JavaScript frontend, with bcrypt password hashing and session-based authentication.",
      ],
      challenges: [
        {
          title: "Booking lifecycle as a state machine",
          detail:
            "A booking moves through explicit states from request to checkout, and only valid transitions are allowed. Modelling it as a state machine keeps the rules in one place instead of scattered across route handlers.",
        },
        {
          title: "Service requests with staff assignment",
          detail:
            "Guests raise service requests during a stay; admins assign them to staff, who update their status. Each role sees only the requests that concern it.",
        },
        {
          title: "Normalised schema and secure sessions",
          detail:
            "The SQLite schema is normalised to 3NF to avoid duplicated guest, room, and booking data. Passwords are hashed with bcrypt, and server-side sessions carry the user's role into every authorisation check.",
        },
      ],
      outcomes: [
        "Three role-specific experiences — Guest, Staff, and Admin — in one system",
        "Full booking lifecycle with enforced state transitions",
        "Admin analytics dashboard over a 3NF relational schema",
      ],
    },
  },
  {
    slug: "crud-app",
    emoji: "🔄",
    title: "CRUD App",
    sub: "Full Stack Monorepo",
    desc: "A full-stack CRUD application with frontend and backend in a single monorepo, deployed together on Vercel using a unified vercel.json. Also available as separate frontend and backend repositories with independent deployments.",
    tags: ["React", "TypeScript", "Vite", "Tailwind", "Express", "PostgreSQL", "Vercel"],
    cat: "Full Stack",
    color: "#5B3CF5",
    bg: "rgba(91,60,245,0.08)",
    border: "rgba(91,60,245,0.18)",
    featured: false,
    image: "/projects/crud-app-showcase.jpg",
    github: "https://github.com/muhammadshakoor/crud_app",
    // Previous Vercel deployment is gone; re-add once redeployed.
    live: "#",
    caseStudy: {
      role: "Full Stack Developer — Personal Project",
      timeline: "2024",
      overview: [
        "A reference full-stack CRUD application demonstrating two deployment strategies for the same codebase: a single monorepo deployed to Vercel with a unified vercel.json, and split frontend/backend repositories with independent deployments.",
        "The goal was a clean, copyable template: Vite + React + Tailwind on the front, Express + PostgreSQL behind a typed API, with both deployment styles documented.",
      ],
      challenges: [
        {
          title: "One repo, one deployment",
          detail:
            "Serving an Express API and a Vite SPA from a single Vercel project requires careful vercel.json routing — API routes to serverless functions, everything else to the static build.",
        },
        {
          title: "Serverless PostgreSQL",
          detail:
            "Connection pooling matters when every API call may be a cold serverless invocation. The data layer uses pooled connections sized for serverless limits.",
        },
      ],
      outcomes: [
        "Live deployment on Vercel from a single monorepo",
        "Documented split-repo variant for independent scaling",
        "Reusable template for typed full-stack CRUD apps",
      ],
    },
  },
  {
    slug: "mnist-cnn-kitti-object-detection",
    emoji: "🧠",
    title: "MNIST CNN & KITTI Object Detection",
    sub: "Deep Learning & Computer Vision",
    desc: "Built and benchmarked 5 CNN architectures for handwritten digit recognition on MNIST (up to ~99.5% accuracy), then fine-tuned a Faster R-CNN (MobileNetV3-FPN) to detect Cars, Pedestrians, and Cyclists in real KITTI driving footage across three experiments, reaching ~0.59 mAP.",
    tags: ["Python", "PyTorch", "TorchVision", "Jupyter", "MNIST", "KITTI", "Faster R-CNN"],
    cat: "AI/ML",
    color: "#5B3CF5",
    bg: "rgba(91,60,245,0.08)",
    border: "rgba(91,60,245,0.18)",
    featured: false,
    image: "/projects/mnist-cnn-kitti-object-detection-showcase.jpg",
    github: "https://github.com/muhammadshakoor/mnist-cnn-kitti-object-detection",
    live: "#",
    caseStudy: {
      role: "Deep Learning Project — PyTorch",
      overview: [
        "A two-part computer vision project in PyTorch: first, building and benchmarking five CNN architectures for handwritten digit recognition on MNIST; second, fine-tuning a pre-trained Faster R-CNN to detect Cars, Pedestrians, and Cyclists in KITTI driving footage.",
        "Deliverables include saved model weights, training curves and confusion matrices, mAP comparisons across experiments, and visual detection outputs on real driving scenes — as both Jupyter notebooks and plain Python scripts.",
      ],
      challenges: [
        {
          title: "Fair architecture comparison",
          detail:
            "Five CNN variants — baseline, more filters, deeper, batch norm, and ELU + batch norm — were trained under the same data and schedule, so accuracy differences reflect architecture rather than training luck. Accuracy climbed from ~99.2% for the baseline to ~99.5% with batch normalisation.",
        },
        {
          title: "Transfer learning on KITTI",
          detail:
            "A Faster R-CNN with a MobileNetV3-FPN backbone was fine-tuned in three experiments: frozen backbone with only the head trained (~0.52 mAP), full fine-tuning (~0.57 mAP), and temporal frame stacking with 6-channel input (~0.59 mAP).",
        },
        {
          title: "Building labels from raw KITTI data",
          detail:
            "KITTI raw sequences ship 3D tracklets, not 2D boxes. The pipeline parses the tracklet XML, projects 3D boxes into the camera image using the calibration matrices, and derives the 2D bounding boxes used for training.",
        },
      ],
      outcomes: [
        "5 CNN architectures benchmarked head-to-head on MNIST, up to ~99.5% accuracy",
        "Faster R-CNN fine-tuned for Cars, Pedestrians & Cyclists, up to ~0.59 mAP",
        "Reproducible notebooks, scripts, and saved model weights",
      ],
    },
  },
  {
    slug: "rest-api-boilerplate",
    emoji: "🔌",
    title: "REST API Boilerplate",
    sub: "Production-Ready Node.js Backend",
    desc: "A battle-tested backend starter with Express.js, PostgreSQL, JWT auth, RBAC, Docker, rate limiting, request validation, and structured error handling — everything needed to ship a secure API fast.",
    tags: ["Node.js", "Express.js", "PostgreSQL", "TypeScript", "Docker", "JWT", "RBAC"],
    cat: "Backend",
    color: "#00A882",
    bg: "rgba(0,168,130,0.08)",
    border: "rgba(0,168,130,0.18)",
    featured: false,
    image: "/projects/rest-api-boilerplate-showcase.jpg",
    // Private repository.
    live: "#",
    caseStudy: {
      role: "Backend Developer — Personal Project",
      timeline: "2024",
      overview: [
        "A production-ready REST API starter built to eliminate the boilerplate cost on every new Node.js project. It ships with Express.js, PostgreSQL (via connection pooling), TypeScript types throughout, Docker Compose for local dev, and a full auth layer out of the box.",
        "The goal was a template strict enough to enforce good patterns — structured error responses, input validation, role-based access — without locking teams into a framework.",
      ],
      challenges: [
        {
          title: "Consistent error handling",
          detail:
            "Every API route funnels through a central error middleware that maps domain errors to HTTP status codes and returns a uniform JSON shape — so clients never parse surprise error formats.",
        },
        {
          title: "Role-based access at the middleware layer",
          detail:
            "RBAC is enforced as composable route middleware rather than scattered if-checks, making it easy to add or change permissions without touching business logic.",
        },
        {
          title: "Docker-first local development",
          detail:
            "A single docker-compose up spins up the API, PostgreSQL, and a migration runner — so any developer can be productive in minutes with no manual database setup.",
        },
      ],
      outcomes: [
        "Drop-in backend starter used across multiple projects",
        "JWT + refresh token auth and RBAC wired in from day one",
        "Dockerised environment eliminates local setup friction",
      ],
    },
  },
  {
    slug: "jwt-auth-system",
    emoji: "🔐",
    title: "JWT Auth System",
    sub: "Authentication Boilerplate",
    desc: "Production-ready auth with JWT + refresh tokens, email verification, OAuth, and two-factor authentication.",
    tags: ["Node.js", "Express", "JWT", "MongoDB", "Nodemailer"],
    cat: "Backend",
    color: "#00A882",
    bg: "rgba(0,168,130,0.08)",
    border: "rgba(0,168,130,0.18)",
    featured: false,
    image: "/projects/jwt-auth-system-showcase.jpg",
    // Private repository.
    live: "#",
    caseStudy: {
      role: "Backend Developer — Personal Project",
      timeline: "2023",
      overview: [
        "A production-ready authentication boilerplate covering the full account lifecycle: registration with email verification, JWT access + refresh token rotation, OAuth sign-in, and two-factor authentication.",
        "Designed as a drop-in starting point for new Node.js projects, so auth never has to be rebuilt from scratch.",
      ],
      challenges: [
        {
          title: "Refresh token rotation",
          detail:
            "Long-lived sessions without long-lived access tokens: refresh tokens rotate on every use and are revocable server-side, limiting the blast radius of a leaked token.",
        },
        {
          title: "Layered verification",
          detail:
            "Email verification, OAuth identities, and TOTP-based 2FA each add a trust layer without blocking the basic sign-up flow.",
        },
      ],
      outcomes: [
        "Reusable auth foundation with JWT + refresh rotation",
        "Email verification and 2FA out of the box",
        "OAuth sign-in alongside password auth",
      ],
    },
  },
];

export const categories = ["All", "Full Stack", "Enterprise", "AI/ML", "Backend"];
