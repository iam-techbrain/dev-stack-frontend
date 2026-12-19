import * as React from "react";
import {
  Atom,
  Check,
  Copy,
  ExternalLink,
  Info,
  KeyRound,
  Server,
  Zap,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface CliPackageItem {
  id: string;
  label: string;
  name: string;
  stack: string;
  registry: "npm" | "PyPI";
  installCmd: string;
  latestCmd?: string;
  url: string;
  description: string;
  packageGroups: { label: string; items: string }[];
  stepsCode: string;
  seededAccounts?: { role: string; email: string }[];
  icon: typeof Atom;
}

const CLI_PACKAGES: CliPackageItem[] = [
  {
    id: "react-mvc-shadcn",
    label: "React + shadcn/ui",
    name: "create-react-mvc-shadcn",
    stack: "React 19 + TypeScript + Tailwind v4 + shadcn/ui",
    registry: "npm",
    installCmd: "npx create-react-mvc-shadcn",
    latestCmd: "npx create-react-mvc-shadcn@latest",
    url: "https://www.npmjs.com/package/create-react-mvc-shadcn",
    description:
      "Production-ready MVC React frontend pre-configured with Tailwind v4, shadcn/ui, Axios Bearer interceptor, and ready-made pages.",
    packageGroups: [
      { label: "Core", items: "react (v19), react-dom, vite, typescript" },
      {
        label: "Routing & API",
        items: "react-router-dom, axios (Bearer + 401 handler), zod",
      },
      {
        label: "UI & Styling",
        items: "tailwindcss (v4), shadcn/ui, lucide-react, sonner, clsx",
      },
      { label: "Testing", items: "vitest, @testing-library/react" },
      {
        label: "Ready Pages",
        items: "Landing, Login (Demo), Register, Dashboard, Users, Levels, Profile",
      },
    ],
    stepsCode: `# Step 1: Create project (Enter for "my-app" or pass folder name)
npx create-react-mvc-shadcn
# Optional: npx create-react-mvc-shadcn frontend

# Step 2: Enter project folder
cd my-app

# Step 3: Set backend URL in .env
# VITE_API_URL=http://localhost:5000/api/v1

# Step 4: Start frontend dev server
npm run dev`,
    icon: Atom,
  },
  {
    id: "express-mvc-prisma",
    label: "Express + Prisma",
    name: "create-express-mvc-prisma",
    stack: "Express.js + TypeScript + Prisma ORM + RBAC",
    registry: "npm",
    installCmd: "npx create-express-mvc-prisma",
    latestCmd: "npx create-express-mvc-prisma@latest",
    url: "https://www.npmjs.com/package/create-express-mvc-prisma",
    description:
      "Production-ready Express.js MVC backend with Prisma ORM, JWT auth, Zod validation, RBAC levels, and Vitest + Supertest.",
    packageGroups: [
      { label: "Core & ORM", items: "express, @prisma/client, prisma, typescript, tsx" },
      {
        label: "Auth & Security",
        items: "jsonwebtoken, bcryptjs, helmet, cors, zod, morgan, dotenv",
      },
      { label: "Testing", items: "vitest, supertest" },
      {
        label: "Ready Modules",
        items: "Auth (/auth), Users (/users), Levels/RBAC (ADMIN, MANAGER, USER)",
      },
    ],
    stepsCode: `# Step 1: Create project (npm install runs automatically)
npx create-express-mvc-prisma
# Optional: npx create-express-mvc-prisma backend

# Step 2: Enter project folder
cd my-app

# Step 3: Generate Prisma client & push tables
npx prisma generate
npx prisma db push

# Step 4: Seed default ADMIN, MANAGER, USER data
npm run prisma:seed

# Step 5: Start backend server
npm run dev`,
    seededAccounts: [
      { role: "Admin", email: "admin@example.com" },
      { role: "Manager", email: "manager@example.com" },
      { role: "User", email: "user@example.com" },
    ],
    icon: Server,
  },
  {
    id: "fastapi-mvc-sqlalchemy",
    label: "FastAPI + SQLAlchemy",
    name: "create-fastapi-mvc-sqlalchemy",
    stack: "FastAPI + SQLAlchemy ORM + Pydantic",
    registry: "PyPI",
    installCmd: "pip install create-fastapi-mvc-sqlalchemy",
    url: "https://pypi.org/project/create-fastapi-mvc-sqlalchemy/",
    description:
      "Python CLI package to scaffold a clean FastAPI MVC backend powered by SQLAlchemy, Pydantic validation, and modular routers.",
    packageGroups: [
      { label: "Core & ORM", items: "fastapi, uvicorn, sqlalchemy, pydantic" },
      { label: "Architecture", items: "Modular routers, services, schemas & ORM models" },
      { label: "API Docs", items: "Automatic Swagger UI (/docs) & ReDoc" },
    ],
    stepsCode: `# Step 1: Install CLI package
pip install create-fastapi-mvc-sqlalchemy

# Step 2: Scaffold FastAPI MVC project
create-fastapi-mvc-sqlalchemy my-api

# Step 3: Run development server
cd my-api
uvicorn app.main:app --reload`,
    icon: Zap,
  },
];

function CopyCommandButton({
  text,
  label = "Copy",
}: {
  text: string;
  label?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleCopy}
      className="h-7 gap-1.5 rounded-lg border-border/80 bg-background text-xs shadow-none"
    >
      {copied ? (
        <Check className="size-3.5 text-emerald-600" />
      ) : (
        <Copy className="size-3.5 text-muted-foreground" />
      )}
      {copied ? "Copied" : label}
    </Button>
  );
}

export function CliPackagesPage() {
  const [selectedId, setSelectedId] = React.useState<string>(CLI_PACKAGES[0].id);
  const pkg = CLI_PACKAGES.find((p) => p.id === selectedId) ?? CLI_PACKAGES[0];
  const ActiveIcon = pkg.icon;

  return (
    <div className="space-y-5 pb-10">
      {/* Clean Top Switcher Card */}
      <Card className="rounded-xl border-border/70 bg-card shadow-none">
        <CardHeader className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-xl font-bold tracking-tight sm:text-2xl">
                CLI Packages &amp; Quick Start
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                Pick a stack below to view its install command, included packages, and setup steps.
              </CardDescription>
            </div>
            <Badge variant="outline" className="w-fit rounded-full text-[11px]">
              3 Official Starters
            </Badge>
          </div>

          {/* Segmented Package Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-border/60 bg-muted/40 p-1">
            {CLI_PACKAGES.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === pkg.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={cn(
                    "inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md px-3 py-2 text-xs font-medium transition-all active:scale-[0.98] sm:flex-initial",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm shadow-primary/25"
                      : "text-muted-foreground hover:bg-background/70 hover:text-foreground"
                  )}
                >
                  <Icon className="size-3.5 shrink-0" />
                  <span>{item.label}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0 text-[10px]",
                      isActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {item.registry}
                  </span>
                </button>
              );
            })}
          </div>
        </CardHeader>
      </Card>

      {/* Active Package Details */}
      <Card className="rounded-xl border-border/70 bg-card shadow-none">
        <CardHeader className="border-b border-border/60 pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/25">
                <ActiveIcon className="size-5" />
              </div>
              <div>
                <CardTitle className="font-mono text-base font-bold">
                  {pkg.name}
                </CardTitle>
                <p className="text-xs text-muted-foreground">{pkg.stack}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <CopyCommandButton text={pkg.installCmd} label="Copy Command" />
              {pkg.latestCmd && (
                <CopyCommandButton text={pkg.latestCmd} label="Copy @latest" />
              )}
              <a
                href={pkg.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-border/80 bg-background px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/60"
              >
                Open {pkg.registry}
                <ExternalLink className="size-3 text-muted-foreground" />
              </a>
            </div>
          </div>
          <p className="pt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {pkg.description}
          </p>
        </CardHeader>

        <CardContent className="grid gap-5 p-5 lg:grid-cols-12">
          {/* Left: Included Packages + Accounts */}
          <div className="space-y-3 lg:col-span-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Included Packages &amp; Features
            </div>
            <div className="space-y-2">
              {pkg.packageGroups.map((group) => (
                <div
                  key={group.label}
                  className="rounded-lg border border-border/60 bg-muted/20 p-3 text-xs"
                >
                  <div className="font-semibold text-foreground">
                    {group.label}
                  </div>
                  <div className="mt-0.5 text-muted-foreground">
                    {group.items}
                  </div>
                </div>
              ))}
            </div>

            {pkg.seededAccounts && (
              <div className="space-y-2 rounded-lg border border-border/60 bg-muted/25 p-3">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-1.5">
                    <KeyRound className="size-3.5 text-primary" />
                    Default Seeded Accounts
                  </span>
                  <code className="rounded bg-background px-1.5 py-0.5 font-mono text-[11px]">
                    Password@123
                  </code>
                </div>
                <div className="space-y-1 text-xs">
                  {pkg.seededAccounts.map((acc) => (
                    <div
                      key={acc.email}
                      className="flex items-center justify-between text-muted-foreground"
                    >
                      <span className="font-medium text-foreground">
                        {acc.role}
                      </span>
                      <code className="font-mono text-[11px]">{acc.email}</code>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Step-by-Step Setup + @latest Note */}
          <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Step-by-Step Commands
                </span>
                <CopyCommandButton text={pkg.stepsCode} label="Copy Steps" />
              </div>
              <pre className="overflow-x-auto rounded-lg border border-border/60 bg-muted/30 p-4 font-mono text-xs leading-relaxed text-foreground">
                {pkg.stepsCode}
              </pre>
            </div>

            {pkg.latestCmd && (
              <div className="flex items-start gap-2.5 rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs leading-relaxed">
                <Info className="mt-0.5 size-4 shrink-0 text-primary" />
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    Need <code className="font-mono">@latest</code>?{" "}
                  </span>
                  Normal usage only needs{" "}
                  <code className="font-mono text-foreground">
                    {pkg.installCmd}
                  </code>
                  . Use{" "}
                  <code className="font-mono text-foreground">
                    {pkg.latestCmd}
                  </code>{" "}
                  right after publishing a new version to bypass the local{" "}
                  <code className="font-mono">npx</code> cache.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
