import type { ArchitectureSection, StackId } from "@/types/architecture";

export const ARCHITECTURE_SECTIONS: Record<StackId, ArchitectureSection> = {
  react: {
    id: "react",
    path: "/react",
    label: "React",
    kind: "Library",
    title: "React (Frontend Universal Structure)",
    badge: "Frontend",
    badgeClass:
      "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-400",
    accentGradient:
      "from-sky-500/10 via-cyan-500/5 to-transparent dark:from-sky-500/15",
    accentDot: "bg-sky-500",
    whatIsIt:
      "React is a component-based JavaScript library by Meta used to build fast, interactive Single Page Applications (SPAs) and modern web user interfaces.",
    howItWorks: [
      {
        title: "1. Components & JSX",
        description:
          "The UI is broken into small reusable building blocks (Navbar, Button, Card), where each component encapsulates its own markup and logic.",
      },
      {
        title: "2. Virtual DOM & Reconciliation",
        description:
          "When state changes, React compares a lightweight Virtual DOM in memory and updates only the changed parts of the real DOM.",
      },
      {
        title: "3. Hooks & Unidirectional Data",
        description:
          "State and side effects are managed with hooks (useState, useEffect, custom hooks), while props flow predictably from parent to child.",
      },
    ],
    strengths: [
      "Reusable component architecture with the best shadcn/ui and Tailwind CSS ecosystem",
      "Instant Hot Module Replacement (HMR) and blazing-fast production builds with Vite",
      "Feature-sliced folder layout (features/) keeps large codebases clean and scalable",
      "Strong TypeScript support and seamless integration with any REST or GraphQL API",
    ],
    rawTree: `src/
├── pages/                # Route pages (Home, Login, Dashboard)
├── components/
│   ├── ui/               # Pure shadcn/ui components (Button, Input, Dialog)
│   └── shared/           # Common layout components (Navbar, Footer, Sidebar)
├── features/             # Core feature modules (Each feature gets its own folder)
│   ├── auth/
│   │   ├── components/   # LoginForm, SignupCard
│   │   ├── hooks/        # useAuth
│   │   └── api.ts        # Auth-related API calls
│   └── products/
├── hooks/                # Global custom hooks (useDebounce, useLocalStorage)
├── lib/                  # Third-party configs (axios.ts, utils.ts)
├── store/                # Global state (Zustand / Redux)
├── types/                # Global TypeScript interfaces
├── App.tsx               # Root router and providers
└── main.tsx              # React entry point`,
    tree: {
      name: "src/",
      type: "folder",
      children: [
        {
          name: "pages/",
          type: "folder",
          comment: "Route pages (Home, Login, Dashboard)",
        },
        {
          name: "components/",
          type: "folder",
          children: [
            {
              name: "ui/",
              type: "folder",
              comment: "Pure shadcn/ui components (Button, Input, Dialog)",
            },
            {
              name: "shared/",
              type: "folder",
              comment: "Common layout components (Navbar, Footer, Sidebar)",
            },
          ],
        },
        {
          name: "features/",
          type: "folder",
          comment: "Core feature modules (Each feature gets its own folder)",
          children: [
            {
              name: "auth/",
              type: "folder",
              children: [
                {
                  name: "components/",
                  type: "folder",
                  comment: "LoginForm, SignupCard",
                },
                {
                  name: "hooks/",
                  type: "folder",
                  comment: "useAuth",
                },
                {
                  name: "api.ts",
                  type: "file",
                  ext: "ts",
                  comment: "Auth-related API calls",
                },
              ],
            },
            {
              name: "products/",
              type: "folder",
            },
          ],
        },
        {
          name: "hooks/",
          type: "folder",
          comment: "Global custom hooks (useDebounce, useLocalStorage)",
        },
        {
          name: "lib/",
          type: "folder",
          comment: "Third-party configs (axios.ts, utils.ts)",
        },
        {
          name: "store/",
          type: "folder",
          comment: "Global state (Zustand / Redux)",
        },
        {
          name: "types/",
          type: "folder",
          comment: "Global TypeScript interfaces",
        },
        {
          name: "App.tsx",
          type: "file",
          ext: "ts",
          comment: "Root router and providers",
        },
        {
          name: "main.tsx",
          type: "file",
          ext: "ts",
          comment: "React entry point",
        },
      ],
    },
    landingStructure: {
      title: "React Landing Page Structure (with shadcn/ui)",
      badge: "Landing Page",
      rawTree: `src/
├── components/
│   ├── ui/                   # shadcn/ui components (Button, Card, Badge, Accordion, Sheet)
│   └── shared/
│       ├── navbar.tsx        # Logo, nav links, CTA button & mobile Sheet menu
│       └── footer.tsx        # Links, social icons & copyright
├── features/
│   └── landing/
│       ├── components/
│       │   ├── hero.tsx          # Headline, subtitle, primary/secondary CTA & visual
│       │   ├── logo-strip.tsx    # Trusted-by brands / social proof
│       │   ├── features.tsx      # 3-column bento / shadcn Card feature grid
│       │   ├── pricing.tsx       # Monthly/Yearly Tabs + Pricing Cards
│       │   ├── testimonials.tsx  # User reviews grid
│       │   ├── faq.tsx           # shadcn Accordion FAQ section
│       │   └── cta-banner.tsx    # Final conversion banner
│       └── data.ts               # All copy, features, pricing & FAQ data
└── pages/
    └── landing-page.tsx          # Assembles all sections in clean order`,
      tree: {
        name: "src/",
        type: "folder",
        children: [
          {
            name: "components/",
            type: "folder",
            children: [
              {
                name: "ui/",
                type: "folder",
                comment:
                  "shadcn/ui components (Button, Card, Badge, Accordion, Sheet)",
              },
              {
                name: "shared/",
                type: "folder",
                children: [
                  {
                    name: "navbar.tsx",
                    type: "file",
                    ext: "ts",
                    comment: "Logo, nav links, CTA button & mobile Sheet menu",
                  },
                  {
                    name: "footer.tsx",
                    type: "file",
                    ext: "ts",
                    comment: "Links, social icons & copyright",
                  },
                ],
              },
            ],
          },
          {
            name: "features/",
            type: "folder",
            children: [
              {
                name: "landing/",
                type: "folder",
                children: [
                  {
                    name: "components/",
                    type: "folder",
                    children: [
                      {
                        name: "hero.tsx",
                        type: "file",
                        ext: "ts",
                        comment:
                          "Headline, subtitle, primary/secondary CTA & visual",
                      },
                      {
                        name: "logo-strip.tsx",
                        type: "file",
                        ext: "ts",
                        comment: "Trusted-by brands / social proof",
                      },
                      {
                        name: "features.tsx",
                        type: "file",
                        ext: "ts",
                        comment: "3-column bento / shadcn Card feature grid",
                      },
                      {
                        name: "pricing.tsx",
                        type: "file",
                        ext: "ts",
                        comment: "Monthly/Yearly Tabs + Pricing Cards",
                      },
                      {
                        name: "testimonials.tsx",
                        type: "file",
                        ext: "ts",
                        comment: "User reviews grid",
                      },
                      {
                        name: "faq.tsx",
                        type: "file",
                        ext: "ts",
                        comment: "shadcn Accordion FAQ section",
                      },
                      {
                        name: "cta-banner.tsx",
                        type: "file",
                        ext: "ts",
                        comment: "Final conversion banner",
                      },
                    ],
                  },
                  {
                    name: "data.ts",
                    type: "file",
                    ext: "ts",
                    comment: "All copy, features, pricing & FAQ data",
                  },
                ],
              },
            ],
          },
          {
            name: "pages/",
            type: "folder",
            children: [
              {
                name: "landing-page.tsx",
                type: "file",
                ext: "ts",
                comment: "Assembles all sections in clean order",
              },
            ],
          },
        ],
      },
    },
    cursorPrompt: {
      title: "Cursor Prompt — React + shadcn/ui Landing Page",
      subtitle:
        "Copy and paste this prompt into Cursor Composer or Chat to generate a landing page using this exact structure and shadcn/ui.",
      prompt: `Build a modern, production-ready Landing Page using React (Vite), TypeScript, Tailwind CSS, and shadcn/ui.

Follow this exact folder structure:
- src/components/ui/ -> Official shadcn/ui components ONLY (Button, Card, Badge, Tabs, Accordion, Sheet, Input, Separator). Install them via \`npx shadcn@latest add\`.
- src/components/shared/ -> Navbar (sticky, responsive mobile Sheet menu, light/dark toggle) and Footer.
- src/features/landing/components/ -> Hero, LogoStrip, Features (bento Card grid), Pricing (Monthly/Yearly Tabs), Testimonials, FAQ (shadcn Accordion), and CtaBanner.
- src/features/landing/data.ts -> Keep all copy, feature items, pricing plans, and FAQs cleanly separated here.
- src/pages/landing-page.tsx -> Compose all landing sections in order.

Design rules:
1. Default theme must be clean White (light mode) with a working Dark mode toggle.
2. Use Lucide React icons and consistent shadcn/ui tokens (bg-background, text-muted-foreground, border-border).
3. Fully responsive for mobile, tablet, and desktop.
4. Keep code modular, strongly typed with TypeScript, and verify with \`npm run build\`.`,
    },
  },

  express: {
    id: "express",
    path: "/express",
    label: "Express",
    kind: "Framework",
    title: "Express.js (Backend Universal Structure)",
    badge: "Backend",
    badgeClass:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    accentGradient:
      "from-emerald-500/10 via-green-500/5 to-transparent dark:from-emerald-500/15",
    accentDot: "bg-emerald-500",
    whatIsIt:
      "Express.js is the most popular fast, minimalist web framework for Node.js, ideal for building REST APIs, microservices, and scalable backend servers.",
    howItWorks: [
      {
        title: "1. Request -> Middleware Pipeline",
        description:
          "Every incoming request flows through middlewares (CORS, JSON parser, rateLimiter, authMiddleware) before reaching the target route.",
      },
      {
        title: "2. 3-Layer Flow",
        description:
          "Route -> Validation (Zod/Joi) -> Controller (req/res) -> Service (business logic & DB calls) enforces clean separation of concerns.",
      },
      {
        title: "3. Non-Blocking Event Loop",
        description:
          "Powered by Node.js asynchronous I/O, Express handles thousands of concurrent API requests without blocking threads.",
      },
    ],
    strengths: [
      "Lightweight and unopinionated — gives you full freedom to build a clean modular architecture",
      "Rich middleware ecosystem (Helmet, CORS, Rate Limiter, Morgan, Multer, JWT)",
      "Unified JS/TS stack across frontend (React/Next.js) and backend speeds up full-stack development",
      "Separating app.js and server.js makes Supertest integration testing and scaling effortless",
    ],
    rawTree: `src/
├── config/               # DB connection, env variables, Redis/Kafka config
├── modules/              # Feature-wise modules (Best for scaling)
│   ├── auth/
│   │   ├── auth.routes.js       # Defines URL endpoints only
│   │   ├── auth.controller.js   # Handles req/res only
│   │   ├── auth.service.js      # Core business logic & DB calls
│   │   └── auth.validation.js   # Zod / Joi schema validation
│   └── orders/
├── middlewares/          # authMiddleware, errorHandler, rateLimiter
├── utils/                # Helper functions (ApiResponse, ApiError, logger)
├── app.js                # Express app setup and middlewares
└── server.js             # Server startup and DB connection`,
    tree: {
      name: "src/",
      type: "folder",
      children: [
        {
          name: "config/",
          type: "folder",
          comment: "DB connection, env variables, Redis/Kafka config",
        },
        {
          name: "modules/",
          type: "folder",
          comment: "Feature-wise modules (Best for scaling)",
          children: [
            {
              name: "auth/",
              type: "folder",
              children: [
                {
                  name: "auth.routes.js",
                  type: "file",
                  ext: "js",
                  comment: "Defines URL endpoints only",
                },
                {
                  name: "auth.controller.js",
                  type: "file",
                  ext: "js",
                  comment: "Handles req/res only",
                },
                {
                  name: "auth.service.js",
                  type: "file",
                  ext: "js",
                  comment: "Core business logic & DB calls",
                },
                {
                  name: "auth.validation.js",
                  type: "file",
                  ext: "js",
                  comment: "Zod / Joi schema validation",
                },
              ],
            },
            {
              name: "orders/",
              type: "folder",
            },
          ],
        },
        {
          name: "middlewares/",
          type: "folder",
          comment: "authMiddleware, errorHandler, rateLimiter",
        },
        {
          name: "utils/",
          type: "folder",
          comment: "Helper functions (ApiResponse, ApiError, logger)",
        },
        {
          name: "app.js",
          type: "file",
          ext: "js",
          comment: "Express app setup and middlewares",
        },
        {
          name: "server.js",
          type: "file",
          ext: "js",
          comment: "Server startup and DB connection",
        },
      ],
    },
    cursorPrompt: {
      title: "Cursor Prompt — Express.js Backend + Fullstack Ready",
      subtitle:
        "Paste this prompt into Cursor to scaffold a 3-layer Express backend ready to connect with a React/Next.js + shadcn/ui frontend.",
      prompt: `Build a production-ready Express.js REST API following a strict 3-layer modular architecture:

src/
├── config/          (db.js, env.js)
├── modules/
│   ├── auth/        (auth.routes.js, auth.controller.js, auth.service.js, auth.validation.js)
│   └── orders/      (orders.routes.js, orders.controller.js, orders.service.js, orders.validation.js)
├── middlewares/     (authMiddleware.js, validate.js, errorHandler.js, rateLimiter.js)
├── utils/           (ApiResponse.js, ApiError.js, asyncHandler.js, logger.js)
├── app.js           (Express app setup, CORS for React/Next frontend, Helmet, routes mount)
└── server.js        (DB connect + app.listen + graceful shutdown)

Strict rules:
1. Routes only define endpoints and attach validation/auth middlewares.
2. Controllers only extract req data, call service, and return ApiResponse.
3. Services contain all business logic and DB queries — never pass req/res into services.
4. Validate all incoming body/params/query using Zod schemas.
5. Return consistent JSON responses { success, statusCode, message, data } so a React/Next.js + shadcn/ui frontend can consume it cleanly.`,
    },
  },

  next: {
    id: "next",
    path: "/next",
    label: "Next.js",
    kind: "Framework",
    title: "Next.js (Frontend Universal Structure)",
    badge: "Fullstack",
    badgeClass:
      "border-zinc-500/30 bg-zinc-500/10 text-zinc-700 dark:text-zinc-300",
    accentGradient:
      "from-zinc-500/10 via-slate-500/5 to-transparent dark:from-zinc-500/15",
    accentDot: "bg-zinc-900 dark:bg-zinc-100",
    whatIsIt:
      "Next.js is a production-grade full-stack React framework offering Server Components, file-based App Router, SEO-friendly SSR/SSG, and built-in API routes.",
    howItWorks: [
      {
        title: "1. File-Based App Router",
        description:
          "Each folder inside src/app/ maps to a URL route, while route groups like (auth) or (marketing) share layouts without affecting the URL.",
      },
      {
        title: "2. Server & Client Components",
        description:
          "Components render on the server by default for fast loads and strong SEO; add 'use client' only where interactivity is needed.",
      },
      {
        title: "3. Built-in Optimizations",
        description:
          "Automatic code splitting, next/image, Metadata SEO, caching, and Server Actions work out of the box with minimal setup.",
      },
    ],
    strengths: [
      "Excellent SEO and ultra-fast initial page loads — ideal for landing pages and SaaS apps",
      "First-class App Router support for shadcn/ui and Tailwind CSS",
      "Clean multi-layout separation using (marketing) and (auth) route groups",
      "Full-stack capable with Prisma/database queries and API routes in the same project",
    ],
    rawTree: `src/
├── app/                  # Routing and pages only (Next.js App Router)
│   ├── (auth)/           # Route groups (login, register)
│   ├── dashboard/
│   └── layout.tsx
├── components/
│   ├── ui/               # Pure shadcn/ui components (Button, Input, Dialog)
│   └── shared/           # Common layout components (Navbar, Footer, Sidebar)
├── features/             # Core feature modules (Each feature gets its own folder)
│   ├── auth/
│   │   ├── components/   # LoginForm, SignupCard
│   │   ├── hooks/        # useAuth
│   │   └── api.ts        # Auth-related API calls
│   └── products/
├── hooks/                # Global custom hooks (useDebounce, useLocalStorage)
├── lib/                  # Third-party configs (axios.ts, utils.ts, prisma.ts)
├── store/                # Global state (Zustand / Redux)
└── types/                # Global TypeScript interfaces`,
    tree: {
      name: "src/",
      type: "folder",
      children: [
        {
          name: "app/",
          type: "folder",
          comment: "Routing and pages only (Next.js App Router)",
          children: [
            {
              name: "(auth)/",
              type: "folder",
              comment: "Route groups (login, register)",
            },
            {
              name: "dashboard/",
              type: "folder",
            },
            {
              name: "layout.tsx",
              type: "file",
              ext: "ts",
            },
          ],
        },
        {
          name: "components/",
          type: "folder",
          children: [
            {
              name: "ui/",
              type: "folder",
              comment: "Pure shadcn/ui components (Button, Input, Dialog)",
            },
            {
              name: "shared/",
              type: "folder",
              comment: "Common layout components (Navbar, Footer, Sidebar)",
            },
          ],
        },
        {
          name: "features/",
          type: "folder",
          comment: "Core feature modules (Each feature gets its own folder)",
          children: [
            {
              name: "auth/",
              type: "folder",
              children: [
                {
                  name: "components/",
                  type: "folder",
                  comment: "LoginForm, SignupCard",
                },
                {
                  name: "hooks/",
                  type: "folder",
                  comment: "useAuth",
                },
                {
                  name: "api.ts",
                  type: "file",
                  ext: "ts",
                  comment: "Auth-related API calls",
                },
              ],
            },
            {
              name: "products/",
              type: "folder",
            },
          ],
        },
        {
          name: "hooks/",
          type: "folder",
          comment: "Global custom hooks (useDebounce, useLocalStorage)",
        },
        {
          name: "lib/",
          type: "folder",
          comment: "Third-party configs (axios.ts, utils.ts, prisma.ts)",
        },
        {
          name: "store/",
          type: "folder",
          comment: "Global state (Zustand / Redux)",
        },
        {
          name: "types/",
          type: "folder",
          comment: "Global TypeScript interfaces",
        },
      ],
    },
    landingStructure: {
      title: "Next.js Landing Page Structure (App Router + shadcn/ui)",
      badge: "Landing Page",
      rawTree: `src/
├── app/
│   ├── (marketing)/              # Public landing route group (keeps root URL '/')
│   │   ├── layout.tsx            # Navbar + Footer wrapper
│   │   ├── page.tsx              # Main Landing Page (Server Component, SEO ready)
│   │   └── pricing/page.tsx      # Dedicated pricing page (optional)
│   ├── (auth)/                   # Login & Register route group
│   ├── layout.tsx                # Root HTML, fonts, ThemeProvider & Metadata
│   └── globals.css               # Tailwind v4 + shadcn theme variables
├── components/
│   ├── ui/                       # shadcn/ui (Button, Card, Badge, Accordion, Sheet)
│   └── shared/                   # Navbar, Footer, ThemeToggle
└── features/
    └── landing/
        ├── components/           # Hero, Features, Pricing, Testimonials, FAQ, CTA
        └── data.ts               # Static content & metadata config`,
      tree: {
        name: "src/",
        type: "folder",
        children: [
          {
            name: "app/",
            type: "folder",
            children: [
              {
                name: "(marketing)/",
                type: "folder",
                comment: "Public landing route group (keeps root URL '/')",
                children: [
                  {
                    name: "layout.tsx",
                    type: "file",
                    ext: "ts",
                    comment: "Navbar + Footer wrapper",
                  },
                  {
                    name: "page.tsx",
                    type: "file",
                    ext: "ts",
                    comment: "Main Landing Page (Server Component, SEO ready)",
                  },
                  {
                    name: "pricing/page.tsx",
                    type: "file",
                    ext: "ts",
                    comment: "Dedicated pricing page (optional)",
                  },
                ],
              },
              {
                name: "(auth)/",
                type: "folder",
                comment: "Login & Register route group",
              },
              {
                name: "layout.tsx",
                type: "file",
                ext: "ts",
                comment: "Root HTML, fonts, ThemeProvider & Metadata",
              },
              {
                name: "globals.css",
                type: "file",
                ext: "ts",
                comment: "Tailwind v4 + shadcn theme variables",
              },
            ],
          },
          {
            name: "components/",
            type: "folder",
            children: [
              {
                name: "ui/",
                type: "folder",
                comment:
                  "shadcn/ui (Button, Card, Badge, Accordion, Sheet)",
              },
              {
                name: "shared/",
                type: "folder",
                comment: "Navbar, Footer, ThemeToggle",
              },
            ],
          },
          {
            name: "features/",
            type: "folder",
            children: [
              {
                name: "landing/",
                type: "folder",
                children: [
                  {
                    name: "components/",
                    type: "folder",
                    comment: "Hero, Features, Pricing, Testimonials, FAQ, CTA",
                  },
                  {
                    name: "data.ts",
                    type: "file",
                    ext: "ts",
                    comment: "Static content & metadata config",
                  },
                ],
              },
            ],
          },
        ],
      },
    },
    cursorPrompt: {
      title: "Cursor Prompt — Next.js App Router + shadcn/ui Landing Page",
      subtitle:
        "Paste this into Cursor to generate an SEO-ready Next.js App Router landing page with shadcn/ui components and this exact structure.",
      prompt: `Create a high-converting SaaS Landing Page using Next.js (App Router), TypeScript, Tailwind CSS, and shadcn/ui.

Use this exact folder structure:
- src/app/(marketing)/layout.tsx -> Shared Navbar & Footer layout.
- src/app/(marketing)/page.tsx -> Server Component assembling all landing sections with proper Next.js Metadata for SEO.
- src/components/ui/ -> Official shadcn/ui components (Button, Card, Badge, Tabs, Accordion, Sheet, Separator).
- src/components/shared/ -> Sticky Navbar (mobile Sheet drawer + light/dark toggle) and Footer.
- src/features/landing/components/ -> Hero, LogoStrip, Features (bento grid), Pricing (Monthly/Yearly toggle), Testimonials, FAQ (Accordion), and CtaBanner.
- src/features/landing/data.ts -> Structured typed data for every section.

Requirements:
1. Keep Server Components by default; add "use client" ONLY on interactive components (Navbar drawer, ThemeToggle, Pricing Tabs, FAQ).
2. Default theme should be clean White (light mode) with next-themes dark mode switch.
3. Responsive across mobile/tablet/desktop and pass \`npm run build\` with zero TypeScript errors.`,
    },
  },

  fastapi: {
    id: "fastapi",
    path: "/fastapi",
    label: "FastAPI",
    kind: "Framework",
    title: "FastAPI (Backend Universal Structure)",
    badge: "Backend",
    badgeClass:
      "border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-400",
    accentGradient:
      "from-teal-500/10 via-emerald-500/5 to-transparent dark:from-teal-500/15",
    accentDot: "bg-teal-500",
    whatIsIt:
      "FastAPI is a modern, async-first high-performance Python web framework featuring automatic Swagger documentation and strict Pydantic type validation, ideal for APIs and AI backends.",
    howItWorks: [
      {
        title: "1. ASGI Async Engine",
        description:
          "Built on Starlette and Uvicorn, async/await endpoints handle high concurrency without blocking worker threads.",
      },
      {
        title: "2. Pydantic Validation",
        description:
          "Standard Python type hints automatically power request validation, JSON serialization, and interactive /docs Swagger UI.",
      },
      {
        title: "3. Dependency Injection",
        description:
          "FastAPI's Depends() cleanly injects DB sessions, JWT authentication, and permissions into any endpoint.",
      },
    ],
    strengths: [
      "Automatic interactive Swagger UI (/docs) and ReDoc with zero extra configuration",
      "Native integration with Python AI/ML ecosystems (LangChain, OpenAI, PyTorch)",
      "Strict Pydantic v2 validation catches invalid payloads at the API boundary",
      "Clean modular router + service + models pattern scales effortlessly",
    ],
    rawTree: `app/
├── core/                 # Config, env variables, security (JWT, hashing)
├── db/                   # SQLAlchemy session, Base, migrations (Alembic)
├── modules/              # Feature-wise modules
│   ├── auth/
│   │   ├── router.py     # API endpoints only
│   │   ├── schemas.py    # Pydantic request/response models
│   │   ├── service.py    # Core business logic
│   │   └── models.py     # Database ORM models
│   └── orders/
├── middlewares/          # CORS, logging, rate limiter
├── utils/                # Helper functions & custom exceptions
└── main.py               # FastAPI app instance & router registration`,
    tree: {
      name: "app/",
      type: "folder",
      children: [
        {
          name: "core/",
          type: "folder",
          comment: "Config, env variables, security (JWT, hashing)",
        },
        {
          name: "db/",
          type: "folder",
          comment: "SQLAlchemy session, Base, migrations (Alembic)",
        },
        {
          name: "modules/",
          type: "folder",
          comment: "Feature-wise modules",
          children: [
            {
              name: "auth/",
              type: "folder",
              children: [
                {
                  name: "router.py",
                  type: "file",
                  ext: "py",
                  comment: "API endpoints only",
                },
                {
                  name: "schemas.py",
                  type: "file",
                  ext: "py",
                  comment: "Pydantic request/response models",
                },
                {
                  name: "service.py",
                  type: "file",
                  ext: "py",
                  comment: "Core business logic",
                },
                {
                  name: "models.py",
                  type: "file",
                  ext: "py",
                  comment: "Database ORM models",
                },
              ],
            },
            {
              name: "orders/",
              type: "folder",
            },
          ],
        },
        {
          name: "middlewares/",
          type: "folder",
          comment: "CORS, logging, rate limiter",
        },
        {
          name: "utils/",
          type: "folder",
          comment: "Helper functions & custom exceptions",
        },
        {
          name: "main.py",
          type: "file",
          ext: "py",
          comment: "FastAPI app instance & router registration",
        },
      ],
    },
    cursorPrompt: {
      title: "Cursor Prompt — FastAPI Modular Backend",
      subtitle:
        "Paste into Cursor to scaffold a modular FastAPI backend with Pydantic v2 and async SQLAlchemy.",
      prompt: `Build a modular FastAPI backend using Python 3.12+, Pydantic v2, and async SQLAlchemy with this exact structure:

app/
├── core/        (config.py with pydantic-settings, security.py for JWT & password hashing)
├── db/          (session.py, base.py)
├── modules/
│   ├── auth/    (router.py, schemas.py, service.py, models.py)
│   └── orders/  (router.py, schemas.py, service.py, models.py)
├── middlewares/ (cors, request logging)
├── utils/       (exceptions.py, responses.py)
└── main.py      (FastAPI app + versioned /api/v1 routers)

Rules:
1. Keep routers thin — delegate all business logic to service.py.
2. Use FastAPI Depends() for DB sessions and JWT auth.
3. Configure CORS so a React/Next.js + shadcn/ui frontend can call all endpoints cleanly.`,
    },
  },

  laravel: {
    id: "laravel",
    path: "/laravel",
    label: "Laravel",
    kind: "Framework",
    title: "Laravel (Backend Universal Structure)",
    badge: "Backend",
    badgeClass:
      "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-400",
    accentGradient:
      "from-rose-500/10 via-red-500/5 to-transparent dark:from-rose-500/15",
    accentDot: "bg-rose-500",
    whatIsIt:
      "Laravel is a batteries-included PHP MVC framework offering Eloquent ORM, Queues, Auth, Migrations, and Artisan CLI for rapid production web development.",
    howItWorks: [
      {
        title: "1. Routing & FormRequest",
        description:
          "Requests from routes/api.php pass through Middleware and FormRequest validation before reaching the Controller.",
      },
      {
        title: "2. Service & Repository Layer",
        description:
          "Controllers stay thin while Services hold business logic and Models/Repositories handle Eloquent database queries.",
      },
      {
        title: "3. API Resources",
        description:
          "JsonResource classes transform Eloquent models into clean, consistent JSON API payloads.",
      },
    ],
    strengths: [
      "Eloquent ORM, migrations, queues, mail, and Sanctum auth come built-in",
      "Artisan CLI generates controllers, models, and requests in seconds",
      "Pairs seamlessly with Inertia.js + React + shadcn/ui for modern full-stack apps",
      "Clean MVC + Services separation makes team collaboration smooth",
    ],
    rawTree: `app/
├── Http/
│   ├── Controllers/      # Handle requests & return responses
│   ├── Middleware/       # Auth, role & rate limit middlewares
│   ├── Requests/         # FormRequest validation classes
│   └── Resources/        # API JSON response transformers
├── Models/               # Eloquent ORM models
├── Services/             # Core business logic
├── Repositories/         # Database query abstraction
config/                   # App, DB, Mail, Queue configs
database/
├── migrations/           # DB table schemas
└── seeders/              # Dummy / initial data seeders
routes/
├── api.php               # API endpoints
└── web.php               # Web routes`,
    tree: {
      name: "app/",
      type: "folder",
      children: [
        {
          name: "Http/",
          type: "folder",
          children: [
            {
              name: "Controllers/",
              type: "folder",
              comment: "Handle requests & return responses",
            },
            {
              name: "Middleware/",
              type: "folder",
              comment: "Auth, role & rate limit middlewares",
            },
            {
              name: "Requests/",
              type: "folder",
              comment: "FormRequest validation classes",
            },
            {
              name: "Resources/",
              type: "folder",
              comment: "API JSON response transformers",
            },
          ],
        },
        {
          name: "Models/",
          type: "folder",
          comment: "Eloquent ORM models",
        },
        {
          name: "Services/",
          type: "folder",
          comment: "Core business logic",
        },
        {
          name: "Repositories/",
          type: "folder",
          comment: "Database query abstraction",
        },
        {
          name: "config/",
          type: "folder",
          comment: "App, DB, Mail, Queue configs",
        },
        {
          name: "database/",
          type: "folder",
          children: [
            {
              name: "migrations/",
              type: "folder",
              comment: "DB table schemas",
            },
            {
              name: "seeders/",
              type: "folder",
              comment: "Dummy / initial data seeders",
            },
          ],
        },
        {
          name: "routes/",
          type: "folder",
          children: [
            {
              name: "api.php",
              type: "file",
              ext: "php",
              comment: "API endpoints",
            },
            {
              name: "web.php",
              type: "file",
              ext: "php",
              comment: "Web routes",
            },
          ],
        },
      ],
    },
    cursorPrompt: {
      title: "Cursor Prompt — Laravel Clean Service Architecture",
      subtitle:
        "Paste into Cursor to scaffold a clean Laravel API with Sanctum auth, FormRequests, Services, and API Resources.",
      prompt: `Build a clean Laravel REST API (or Inertia + React + shadcn/ui app) following this architecture:
- app/Http/Controllers/ -> Thin controllers only
- app/Http/Requests/ -> FormRequest classes for all input validation
- app/Http/Resources/ -> Consistent JSON transformers
- app/Services/ -> All business logic
- app/Repositories/ -> Eloquent query abstraction
- app/Models/ -> Eloquent models with relationships
- routes/api.php -> Versioned /v1 API routes protected with Sanctum middleware

Keep controllers thin, avoid raw SQL where Eloquent fits, and include database migrations + seeders.`,
    },
  },

  springboot: {
    id: "springboot",
    path: "/springboot",
    label: "Spring Boot",
    kind: "Framework",
    title: "Spring Boot (Backend Universal Structure)",
    badge: "Backend",
    badgeClass:
      "border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-400",
    accentGradient:
      "from-green-500/10 via-emerald-500/5 to-transparent dark:from-green-500/15",
    accentDot: "bg-green-600",
    whatIsIt:
      "Spring Boot is an enterprise-grade Java backend framework providing auto-configuration, Spring Security, JPA/Hibernate, and proven microservices scalability.",
    howItWorks: [
      {
        title: "1. Controller & DTO Validation",
        description:
          "@RestController validates incoming DTOs using @Valid so raw @Entity classes are never exposed directly.",
      },
      {
        title: "2. Service & Transactions",
        description:
          "@Service holds core business logic and manages @Transactional database boundaries.",
      },
      {
        title: "3. Spring Data JPA Repository",
        description:
          "@Repository interfaces handle database CRUD operations and custom queries cleanly.",
      },
    ],
    strengths: [
      "Enterprise-grade reliability, strict typing, and Spring Security JWT/OAuth2",
      "Dependency Injection (IoC) promotes clean, highly testable layered code",
      "GlobalExceptionHandler (@RestControllerAdvice) ensures uniform error formats",
      "Battle-tested for high-load fintech, banking, and distributed microservices",
    ],
    rawTree: `src/main/
├── java/com/app/
│   ├── config/           # Security, CORS, Swagger, Bean configs
│   ├── controller/       # REST endpoints (@RestController)
│   ├── service/          # Core business logic (@Service)
│   ├── repository/       # JPA / DB layer (@Repository)
│   ├── entity/           # Database entities (@Entity)
│   ├── dto/              # Request & Response DTOs
│   ├── exception/        # GlobalExceptionHandler & custom errors
│   └── Application.java  # Spring Boot main entry point
└── resources/
    └── application.yml   # DB, server port & env configs`,
    tree: {
      name: "src/main/",
      type: "folder",
      children: [
        {
          name: "java/com/app/",
          type: "folder",
          children: [
            {
              name: "config/",
              type: "folder",
              comment: "Security, CORS, Swagger, Bean configs",
            },
            {
              name: "controller/",
              type: "folder",
              comment: "REST endpoints (@RestController)",
            },
            {
              name: "service/",
              type: "folder",
              comment: "Core business logic (@Service)",
            },
            {
              name: "repository/",
              type: "folder",
              comment: "JPA / DB layer (@Repository)",
            },
            {
              name: "entity/",
              type: "folder",
              comment: "Database entities (@Entity)",
            },
            {
              name: "dto/",
              type: "folder",
              comment: "Request & Response DTOs",
            },
            {
              name: "exception/",
              type: "folder",
              comment: "GlobalExceptionHandler & custom errors",
            },
            {
              name: "Application.java",
              type: "file",
              ext: "java",
              comment: "Spring Boot main entry point",
            },
          ],
        },
        {
          name: "resources/",
          type: "folder",
          children: [
            {
              name: "application.yml",
              type: "file",
              ext: "yaml",
              comment: "DB, server port & env configs",
            },
          ],
        },
      ],
    },
    cursorPrompt: {
      title: "Cursor Prompt — Spring Boot Layered REST API",
      subtitle:
        "Paste into Cursor to generate a Java 21 Spring Boot 3 API with Spring Security JWT and clean DTO/Service layers.",
      prompt: `Create a production-ready Spring Boot 3 (Java 21) REST API using this exact package layout:
- config/ (SecurityConfig with JWT, CorsConfig for React/Next frontend, OpenApiConfig)
- controller/ (@RestController endpoints using @Valid DTOs)
- service/ (@Service business logic with @Transactional)
- repository/ (Spring Data JPA repositories)
- entity/ (JPA @Entity classes)
- dto/ (Java record request/response DTOs)
- exception/ (@RestControllerAdvice GlobalExceptionHandler + ApiError response)
- resources/application.yml (profiles, datasource, JPA settings)

Never expose JPA entities directly in controllers. Return clean standardized JSON responses.`,
    },
  },

  flutter: {
    id: "flutter",
    path: "/flutter",
    label: "Flutter",
    kind: "UI Toolkit",
    title: "Flutter (Mobile Universal Structure)",
    badge: "Mobile",
    badgeClass:
      "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400",
    accentGradient:
      "from-blue-500/10 via-indigo-500/5 to-transparent dark:from-blue-500/15",
    accentDot: "bg-blue-500",
    whatIsIt:
      "Flutter is Google's cross-platform UI toolkit for building natively compiled Android, iOS, Web, and Desktop apps from a single Dart codebase at 60/120fps.",
    howItWorks: [
      {
        title: "1. Everything is a Widget",
        description:
          "Layouts, typography, padding, and animations are all composed through a declarative Widget tree.",
      },
      {
        title: "2. Feature-First Clean Architecture",
        description:
          "Each feature cleanly separates data/ (API & models), domain/ (entities), and presentation/ (UI & Riverpod/Bloc state).",
      },
      {
        title: "3. Impeller Rendering Engine",
        description:
          "Direct GPU rendering delivers smooth animations and pixel-consistent UI across both Android and iOS.",
      },
    ],
    strengths: [
      "Single Dart codebase compiles to native performance on Android and iOS",
      "Stateful Hot Reload makes UI iteration instantaneous",
      "Feature-first Clean Architecture keeps large mobile apps maintainable",
      "Rock-solid production stack with GoRouter, Dio, and Riverpod/Bloc",
    ],
    rawTree: `lib/
├── core/                 # Theme, constants, network (Dio), utils
├── routes/               # GoRouter / app navigation setup
├── shared/
│   └── widgets/          # Common widgets (AppButton, AppInput)
├── features/             # Feature modules (Clean Architecture)
│   ├── auth/
│   │   ├── data/         # Models, API datasource & repository impl
│   │   ├── domain/       # Entities & repository contracts
│   │   └── presentation/ # Screens, widgets & Bloc / Riverpod state
│   └── products/
└── main.dart             # App entry point`,
    tree: {
      name: "lib/",
      type: "folder",
      children: [
        {
          name: "core/",
          type: "folder",
          comment: "Theme, constants, network (Dio), utils",
        },
        {
          name: "routes/",
          type: "folder",
          comment: "GoRouter / app navigation setup",
        },
        {
          name: "shared/",
          type: "folder",
          children: [
            {
              name: "widgets/",
              type: "folder",
              comment: "Common widgets (AppButton, AppInput)",
            },
          ],
        },
        {
          name: "features/",
          type: "folder",
          comment: "Feature modules (Clean Architecture)",
          children: [
            {
              name: "auth/",
              type: "folder",
              children: [
                {
                  name: "data/",
                  type: "folder",
                  comment: "Models, API datasource & repository impl",
                },
                {
                  name: "domain/",
                  type: "folder",
                  comment: "Entities & repository contracts",
                },
                {
                  name: "presentation/",
                  type: "folder",
                  comment: "Screens, widgets & Bloc / Riverpod state",
                },
              ],
            },
            {
              name: "products/",
              type: "folder",
            },
          ],
        },
        {
          name: "main.dart",
          type: "file",
          ext: "dart",
          comment: "App entry point",
        },
      ],
    },
    cursorPrompt: {
      title: "Cursor Prompt — Flutter Feature-First Clean Architecture",
      subtitle:
        "Paste into Cursor to scaffold a Flutter app with GoRouter, Dio, Riverpod, and Material 3 light/dark themes.",
      prompt: `Build a Flutter mobile app using Dart, GoRouter, Dio, and Riverpod with this exact feature-first Clean Architecture:

lib/
├── core/        (theme/app_theme.dart light & dark, network/dio_client.dart, constants/)
├── routes/      (app_router.dart using GoRouter)
├── shared/      (widgets/app_button.dart, app_input.dart)
├── features/
│   ├── auth/    (data/, domain/, presentation/screens + providers)
│   └── products/
└── main.dart

Use Material 3, default clean light theme with dark mode toggle, null-safe Dart, and strict separation between presentation UI and data layer.`,
    },
  },

  "vps-cicd": {
    id: "vps-cicd",
    path: "/backend-deploy",
    label: "Backend Deploy",
    kind: "Backend CI/CD",
    title: "VPS Backend Auto-Deploy & CI/CD (Zero-Downtime + Failure Recovery)",
    badge: "DevOps",
    badgeClass:
      "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
    accentGradient:
      "from-amber-500/10 via-orange-500/5 to-transparent dark:from-amber-500/15",
    accentDot: "bg-amber-500",
    whatIsIt:
      "Complete production blueprint for automatically testing, building, and deploying your Backend API to a Linux VPS via GitHub Actions — including PM2/Docker, Nginx SSL, security hardening, and automatic rollback when a deploy or backend fails.",
    howItWorks: [
      {
        title: "1. CI Gate (GitHub Actions)",
        description:
          "Every push to main runs lint, typecheck, tests, and build on GitHub first. Broken code never reaches your VPS.",
      },
      {
        title: "2. Atomic Release & Symlink Switch",
        description:
          "SSH deploys into /var/www/backend/releases/<sha>, links shared .env, and flips the current symlink with zero-downtime pm2 reload.",
      },
      {
        title: "3. Health Check & Auto-Rollback",
        description:
          "If /health fails after deploy, deploy.sh automatically rolls back to the previous release, reloads PM2, and fires a failure alert.",
      },
    ],
    strengths: [
      "Zero-downtime backend deployments with PM2 cluster reload (no 502 Bad Gateway)",
      "Automatic rollback to the last healthy release if /health check fails",
      "Full crash protection: PM2 auto-restart, max_memory_restart, and log rotation",
      "Hardened VPS setup with Nginx reverse proxy, Certbot auto-SSL, UFW, and Fail2ban",
    ],
    rawTree: `/srv/ (Hostinger Ubuntu VPS)
├── datacenter/
│   ├── postgres/                 # Persistent PostgreSQL (uat_db & prod_db)
│   ├── redis/                    # Redis Cache + Rate Limiter + BullMQ
│   └── redpanda/                 # Event Streaming (Multi-API Fan-Out)
├── uat/
│   ├── proxy/
│   │   └── Caddyfile             # Routes UAT domains + Auto SSL
│   └── container/                # All UAT backend containers
│       ├── auth-service/
│       ├── orders-service/
│       ├── docker-compose.yml
│       └── deploy.sh
└── production/
    ├── proxy/
    │   └── Caddyfile             # Routes Prod domains + Auto SSL
    └── container/                # All Production backend containers
        ├── auth-service/
        ├── orders-service/
        ├── docker-compose.yml
        └── deploy.sh`,
    tree: {
      name: "/srv/ (Hostinger Ubuntu VPS)",
      type: "folder",
      children: [
        {
          name: "datacenter/",
          type: "folder",
          comment: "Persistent Databases & Brokers",
          children: [
            {
              name: "postgres/",
              type: "folder",
              comment: "PostgreSQL (separate uat_db & prod_db)",
            },
            {
              name: "redis/",
              type: "folder",
              comment: "Redis Cache + Rate Limiter + BullMQ",
            },
            {
              name: "redpanda/",
              type: "folder",
              comment: "Kafka-compatible Multi-API streaming",
            },
          ],
        },
        {
          name: "uat/",
          type: "folder",
          children: [
            {
              name: "proxy/",
              type: "folder",
              children: [
                {
                  name: "Caddyfile",
                  type: "file",
                  ext: "conf",
                  comment: "Routes UAT domains + Auto SSL",
                },
              ],
            },
            {
              name: "container/",
              type: "folder",
              comment: "All UAT backend containers",
              children: [
                { name: "auth-service/", type: "folder" },
                { name: "orders-service/", type: "folder" },
                {
                  name: "docker-compose.yml",
                  type: "file",
                  ext: "yaml",
                  comment: "UAT containers + mem_limit",
                },
                {
                  name: "deploy.sh",
                  type: "file",
                  ext: "sh",
                  comment: "Blue-Green deploy + cleanup",
                },
              ],
            },
          ],
        },
        {
          name: "production/",
          type: "folder",
          children: [
            {
              name: "proxy/",
              type: "folder",
              children: [
                {
                  name: "Caddyfile",
                  type: "file",
                  ext: "conf",
                  comment: "Routes Prod domains + Auto SSL",
                },
              ],
            },
            {
              name: "container/",
              type: "folder",
              comment: "All Production backend containers",
              children: [
                { name: "auth-service/", type: "folder" },
                { name: "orders-service/", type: "folder" },
                {
                  name: "docker-compose.yml",
                  type: "file",
                  ext: "yaml",
                  comment: "Production Blue-Green containers",
                },
                {
                  name: "deploy.sh",
                  type: "file",
                  ext: "sh",
                  comment: "Healthcheck + Traffic shift + Cleanup",
                },
              ],
            },
          ],
        },
      ],
    },
    cursorPrompt: {
      title: "Cursor Prompt — VPS Backend Auto-Deploy & CI/CD Setup",
      subtitle:
        "Paste this into Cursor inside your backend repo to generate GitHub Actions CI/CD, PM2 config, Nginx proxy, /health route, and auto-rollback deploy script.",
      prompt: `Set up a production-ready, zero-downtime VPS Auto-Deploy CI/CD pipeline for my Backend API:

1. Create \`.github/workflows/deploy.yml\`:
   - Trigger on push to \`main\`.
   - Job 1 (test-and-build): checkout, install deps, run lint, tests, and build.
   - Job 2 (deploy): depends on Job 1, SSH into VPS using \`appleboy/ssh-action@v1.2.0\` with secrets (\`VPS_HOST\`, \`VPS_USER\`, \`VPS_SSH_KEY\`) and run \`/var/www/backend/scripts/deploy.sh \${{ github.sha }}\`.

2. Create \`scripts/deploy.sh\` with \`set -euo pipefail\`:
   - Clone into \`/var/www/backend/releases/$SHA\`, symlink \`shared/.env\`, run \`npm ci --omit=dev\` and build.
   - Update \`/var/www/backend/current\` symlink and run \`pm2 reload ecosystem.config.cjs --update-env\`.
   - Poll \`http://127.0.0.1:4000/health\` 5 times (3s interval).
   - Add a \`trap rollback ERR\` that reverts \`current\` to the previous release and reloads PM2 if any step or healthcheck fails.
   - Prune old releases keeping the last 5.

3. Create \`ecosystem.config.cjs\` for PM2 cluster mode with \`autorestart: true\`, \`max_memory_restart: "512M"\`, \`exp_backoff_restart_delay: 100\`, \`wait_ready: true\`, and \`kill_timeout: 5000\`.

4. Add a \`GET /health\` endpoint that pings the database and returns 200 OK (or 503 if DB is down), plus graceful \`SIGTERM\` shutdown.`,
    },
  },

  "frontend-deploy": {
    id: "frontend-deploy",
    path: "/frontend-deploy",
    label: "Frontend Deploy",
    kind: "Frontend CI/CD",
    title: "Frontend Auto-Deploy & CI/CD (Cloudflare Pages + VPS)",
    badge: "DevOps",
    badgeClass:
      "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-400",
    accentGradient:
      "from-sky-500/10 via-cyan-500/5 to-transparent dark:from-sky-500/15",
    accentDot: "bg-sky-500",
    whatIsIt:
      "Complete CI/CD blueprint for building React/Vite or Next.js frontends in GitHub Actions and deploying zero-downtime to Cloudflare Pages (Global Edge CDN + Free SSL) or Nginx VPS — with SPA routing, cache headers, and instant rollback.",
    howItWorks: [
      {
        title: "1. Build in GitHub Actions",
        description:
          "Runs tsc -b & vite build in the cloud so your VPS RAM is never overloaded.",
      },
      {
        title: "2. Atomic dist/ Sync",
        description:
          "Uploads dist/ to /var/www/frontend/releases/<sha> and flips the current symlink.",
      },
      {
        title: "3. Nginx SPA + Cache Split",
        description:
          "Serves /assets/* with 1-year immutable cache and index.html with no-cache.",
      },
    ],
    strengths: [
      "Zero VPS RAM spikes — all Vite/Next builds happen inside GitHub Actions",
      "Zero 404 errors on refresh using Nginx try_files $uri /index.html",
      "Zero ChunkLoadError blank screens via proper Cache-Control headers",
      "Instant 1-command symlink rollback to any of the last 5 releases",
    ],
    rawTree: `Frontend Repo + VPS/
├── .github/workflows/
│   └── deploy-frontend.yml     # Build dist/ + rsync to VPS
├── dist/                       # Compiled static bundle (index.html + assets/)
└── /var/www/frontend/ (On VPS)
    ├── current -> releases/a1b # Active symlink served by Nginx
    └── releases/
        ├── a1b2c3d/            # Latest dist/
        └── 9f8e7d6/            # Previous dist/ (instant rollback)`,
    tree: {
      name: "Frontend Repo + VPS/",
      type: "folder",
      children: [
        {
          name: ".github/workflows/",
          type: "folder",
          children: [
            {
              name: "deploy-frontend.yml",
              type: "file",
              ext: "yaml",
              comment: "Build dist/ + rsync to VPS",
            },
          ],
        },
        {
          name: "dist/",
          type: "folder",
          comment: "Compiled static bundle (index.html + assets/)",
        },
        {
          name: "/var/www/frontend/ (On VPS)",
          type: "folder",
          children: [
            {
              name: "current -> releases/a1b",
              type: "folder",
              comment: "Active symlink served by Nginx",
            },
            {
              name: "releases/",
              type: "folder",
              comment: "Last 5 dist/ releases for instant rollback",
            },
          ],
        },
      ],
    },
    cursorPrompt: {
      title: "Cursor Prompt — Frontend Auto-Deploy CI/CD",
      subtitle:
        "Paste into Cursor to generate GitHub Actions frontend build + VPS rsync deploy workflow and Nginx SPA config.",
      prompt: `Set up a production Frontend Auto-Deploy CI/CD pipeline for my React (Vite) app:
1. Create .github/workflows/deploy-frontend.yml that runs npm ci, npm run build with VITE_API_URL from secrets, and rsyncs dist/ to /var/www/frontend/releases/$GITHUB_SHA on my VPS, updating the current symlink.
2. Provide an Nginx config with try_files $uri $uri/ /index.html, Cache-Control: no-cache on /index.html, and 1-year immutable cache on /assets/.`,
    },
  },
  "cli-packages": {
    id: "cli-packages",
    path: "/cli-packages",
    label: "CLI Packages",
    kind: "CLI Starter",
    title: "Official CLI Packages & Starter Commands",
    badge: "CLI",
    badgeClass:
      "border-zinc-500/30 bg-zinc-500/10 text-zinc-700 dark:text-zinc-300",
    accentGradient:
      "from-zinc-500/10 via-slate-500/5 to-transparent dark:from-zinc-500/15",
    accentDot: "bg-zinc-900 dark:bg-zinc-100",
    whatIsIt:
      "One-command production starter CLIs for scaffolding clean MVC React + shadcn/ui, Express + Prisma, and FastAPI + SQLAlchemy architectures.",
    howItWorks: [],
    strengths: [],
    rawTree: "",
    tree: { name: "cli/", type: "folder", children: [] },
    cursorPrompt: { title: "", subtitle: "", prompt: "" },
  },

  "system-design-pdf": {
    id: "system-design-pdf",
    path: "/system-design-pdf",
    label: "System Design PDF",
    kind: "PDF Guide",
    title: "The Code Brains — System Design & Production Architecture",
    badge: "Resources",
    badgeClass:
      "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400",
    accentGradient:
      "from-blue-500/10 via-sky-500/5 to-transparent dark:from-blue-500/15",
    accentDot: "bg-blue-500",
    whatIsIt:
      "Complete System Design Structure and Production Architecture PDF by The Code Brains — view directly inside the app or download for offline reference.",
    howItWorks: [],
    strengths: [],
    rawTree: "",
    tree: { name: "docs/", type: "folder", children: [] },
    cursorPrompt: { title: "", subtitle: "", prompt: "" },
  },
};

export const STACK_LIST: ArchitectureSection[] = [
  ARCHITECTURE_SECTIONS.react,
  ARCHITECTURE_SECTIONS.express,
  ARCHITECTURE_SECTIONS.next,
  ARCHITECTURE_SECTIONS.fastapi,
  ARCHITECTURE_SECTIONS.laravel,
  ARCHITECTURE_SECTIONS.springboot,
  ARCHITECTURE_SECTIONS.flutter,
  ARCHITECTURE_SECTIONS["frontend-deploy"],
  ARCHITECTURE_SECTIONS["vps-cicd"],
  ARCHITECTURE_SECTIONS["cli-packages"],
  ARCHITECTURE_SECTIONS["system-design-pdf"],
];
