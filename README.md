# DevStack

**Universal Folder Structures, Cursor AI Prompts & Tech Stack Knowledge**

DevStack is an interactive architecture reference and developer documentation web app featuring production-ready folder structures, `shadcn/ui` landing page blueprints, copyable Cursor AI prompts, and deep technical guides across 7 modern tech stacks.

Live site: [devstack.thecodebrains.com](https://devstack.thecodebrains.com/)

---

## Features

- **7 Production Tech Stack Blueprints** — Dedicated guides and routes for React, Next.js, Express.js, FastAPI, Laravel, Spring Boot, and Flutter.
- **Interactive Folder Tree & Raw View** — Explore universal project layouts with inline explanations and copyable directory trees.
- **Landing Page Architectures** — Ready-to-use `shadcn/ui` landing page blueprints for React and Next.js.
- **Copyable Cursor AI Prompts** — Tailored prompts you can paste directly into Cursor to scaffold clean, modular codebases.
- **Lazy-Loaded Stack Knowledge** — Deep-dive guides (history, architecture patterns, and best practices) loaded on demand per stack.
- **Light & Dark Theme** — Built-in theme switcher powered by `ThemeProvider` (defaults to light mode).
- **SEO & LLM Ready** — Includes `llms.txt`, `llms-full.txt`, `sitemap.xml`, `robots.txt`, Open Graph metadata, and JSON-LD structured data.

---

## Supported Stacks

| Stack | Category | Route |
| :--- | :--- | :--- |
| **React** | Frontend | `/react` |
| **Next.js** | Fullstack | `/next` |
| **Express.js** | Backend | `/express` |
| **FastAPI** | Backend | `/fastapi` |
| **Laravel** | Backend | `/laravel` |
| **Spring Boot** | Backend | `/springboot` |
| **Flutter** | Mobile | `/flutter` |

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Routing:** React Router v7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + `tw-animate-css`
- **UI Components:** `shadcn/ui` (`base-nova` style) + `@base-ui/react`
- **Icons & Font:** `lucide-react` & `@fontsource-variable/geist`

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (or `pnpm` / `yarn`)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd dev-stack-frontend

# Install dependencies
npm install
```

### Development

```bash
# Start the Vite development server
npm run dev
```

### Build & Preview

```bash
# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Project Structure

```text
dev-stack-frontend/
├── public/                     # Static assets, favicon, SEO & LLM files (llms.txt, sitemap.xml, _redirects)
├── src/
│   ├── components/
│   │   ├── shared/             # Shared layout & theme components (Footer, ThemeProvider, ThemeToggle)
│   │   └── ui/                 # Reusable shadcn/ui primitives (Badge, Button, Card, ScrollArea, Sheet, Tabs)
│   ├── data/
│   │   ├── knowledge/          # Per-stack deep knowledge modules + lazy loader
│   │   └── stacks.ts           # Architecture definitions, trees, and prompts for all 7 stacks
│   ├── features/
│   │   └── architecture/       # Docs shell, stack view, folder tree card, prompt card, knowledge view
│   ├── lib/
│   │   └── utils.ts            # Utility helpers (cn)
│   ├── pages/                  # Route pages for each tech stack
│   ├── types/
│   │   └── architecture.ts     # TypeScript types for stacks and knowledge data
│   ├── App.tsx                 # Root router and ThemeProvider setup
│   ├── index.css               # Global Tailwind CSS v4 styles and theme variables
│   └── main.tsx                # Application entry point
├── components.json             # shadcn/ui configuration
├── index.html                  # HTML entry with SEO meta tags & JSON-LD
├── package.json                # Dependencies and npm scripts
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite + Tailwind v4 + path alias (@/) config
```

---

## Deployment

This project is configured for **Cloudflare Pages** static SPA hosting:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **SPA Routing:** [public/_redirects](public/_redirects) (`/* /index.html 200`) handles client-side route fallback while serving static assets (`favicon.svg`, `llms.txt`, `llms-full.txt`, `robots.txt`, `sitemap.xml`).

---

## License

MIT License © 2026 [Afzal Alam](LICENSE) — Developed by **Digi Ritual**.
