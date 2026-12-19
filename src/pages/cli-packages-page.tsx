import * as React from "react";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Info,
  KeyRound,
  Layers,
  Server,
  Terminal,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface CliPackageItem {
  id: string;
  name: string;
  stack: string;
  registry: "npm" | "PyPI";
  installCmd: string;
  latestCmd?: string;
  url: string;
  description: string;
  tags: string[];
  packageGroups: { label: string; items: string }[];
  stepsCode: string;
  seededAccounts?: { role: string; email: string }[];
  icon: typeof Atom;
}

const CLI_PACKAGES: CliPackageItem[] = [
  {
    id: "react-mvc-shadcn",
    name: "create-react-mvc-shadcn",
    stack: "React 19 + TypeScript + Tailwind v4 + shadcn/ui",
    registry: "npm",
    installCmd: "npx create-react-mvc-shadcn",
    latestCmd: "npx create-react-mvc-shadcn@latest",
    url: "https://www.npmjs.com/package/create-react-mvc-shadcn",
    description:
      "Production-ready MVC React frontend pre-configured with Tailwind v4, shadcn/ui, Axios Bearer interceptor, and ready-made pages.",
    tags: ["React 19", "shadcn/ui", "Axios + Zod"],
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
    name: "create-express-mvc-prisma",
    stack: "Express.js + TypeScript + Prisma ORM + RBAC",
    registry: "npm",
    installCmd: "npx create-express-mvc-prisma",
    latestCmd: "npx create-express-mvc-prisma@latest",
    url: "https://www.npmjs.com/package/create-express-mvc-prisma",
    description:
      "Production-ready Express.js MVC backend with Prisma ORM, JWT auth, Zod validation, RBAC levels, and Vitest + Supertest.",
    tags: ["Prisma ORM", "JWT + RBAC", "Vitest"],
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
    name: "create-fastapi-mvc-sqlalchemy",
    stack: "FastAPI + SQLAlchemy ORM + Pydantic",
    registry: "PyPI",
    installCmd: "pip install create-fastapi-mvc-sqlalchemy",
    url: "https://pypi.org/project/create-fastapi-mvc-sqlalchemy/",
    description:
      "Python CLI package to scaffold a clean FastAPI MVC backend powered by SQLAlchemy, Pydantic validation, and modular routers.",
    tags: ["SQLAlchemy", "Pydantic", "Swagger /docs"],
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
  const [guidePkg, setGuidePkg] = React.useState<CliPackageItem | null>(null);

  return (
    <div className="space-y-5 pb-10">
      {/* Header Card */}
      <Card className="rounded-xl border-border/70 bg-card shadow-none">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Terminal className="size-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold tracking-tight sm:text-2xl">
                CLI Packages
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                One-command MVC starters for React, Express, and FastAPI. Open{" "}
                <span className="font-medium text-foreground">
                  Installation Guide
                </span>{" "}
                for full setup steps.
              </CardDescription>
            </div>
          </div>
          <Badge variant="outline" className="w-fit rounded-full text-[11px]">
            3 Official Starters • npm &amp; PyPI
          </Badge>
        </CardHeader>
      </Card>

      {/* Clean 3-Card Grid */}
      <div className="grid gap-4 lg:grid-cols-3">
        {CLI_PACKAGES.map((pkg) => {
          const Icon = pkg.icon;
          return (
            <Card
              key={pkg.id}
              className="flex flex-col justify-between rounded-xl border-border/70 bg-card shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md hover:shadow-primary/5"
            >
              <CardHeader className="space-y-3 pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/25">
                    <Icon className="size-4" />
                  </div>
                  <Badge
                    variant="secondary"
                    className="rounded-full text-[11px] font-medium"
                  >
                    {pkg.registry}
                  </Badge>
                </div>

                <div className="space-y-1">
                  <CardTitle className="font-mono text-sm font-bold">
                    {pkg.name}
                  </CardTitle>
                  <div className="text-xs font-medium text-muted-foreground">
                    {pkg.stack}
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  {pkg.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {pkg.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="space-y-1.5 rounded-lg border border-border/60 bg-muted/30 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Command
                    </span>
                    <CopyCommandButton text={pkg.installCmd} />
                  </div>
                  <pre className="overflow-x-auto font-mono text-xs text-foreground">
                    {pkg.installCmd}
                  </pre>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={() => setGuidePkg(pkg)}
                    className="flex-1 gap-1.5 shadow-sm shadow-primary/25 active:scale-[0.98]"
                  >
                    <BookOpen className="size-3.5" />
                    Installation Guide
                  </Button>

                  <a
                    href={pkg.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${pkg.name} on ${pkg.registry}`}
                    className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-border/80 bg-background px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/60"
                  >
                    {pkg.registry}
                    <ExternalLink className="size-3 text-muted-foreground" />
                  </a>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Full-Stack Quick Connect Strip */}
      <Card className="rounded-xl border-border/70 bg-card shadow-none">
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 text-xs">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted/60 text-foreground">
              <Layers className="size-4" />
            </div>
            <div>
              <div className="font-semibold text-foreground">
                Full-Stack Local Connect
              </div>
              <div className="text-muted-foreground">
                Run Express/FastAPI on port <code className="font-mono">5000</code> and set{" "}
                <code className="font-mono text-foreground">
                  VITE_API_URL=http://localhost:5000/api/v1
                </code>{" "}
                in React <code className="font-mono">.env</code>.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="rounded-md border border-border/60 bg-muted/30 px-2 py-1 font-mono text-[11px] text-foreground">
              Backend :5000
            </span>
            <ArrowRight className="size-3.5 shrink-0" />
            <span className="rounded-md border border-primary/25 bg-primary/10 px-2 py-1 font-mono text-[11px] font-medium text-primary">
              Frontend :5173
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Centered Installation Guide Modal (Dialog) */}
      <Dialog
        open={Boolean(guidePkg)}
        onOpenChange={(open) => {
          if (!open) setGuidePkg(null);
        }}
      >
        <DialogContent className="max-h-[85vh] overflow-y-auto rounded-2xl p-0 sm:max-w-2xl">
          {guidePkg && (
            <>
              <DialogHeader className="border-b border-border/60 px-6 py-4">
                <div className="flex items-center gap-3 pr-6">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/25">
                    <guidePkg.icon className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <DialogTitle className="font-mono text-base font-bold">
                        {guidePkg.name}
                      </DialogTitle>
                      <Badge
                        variant="secondary"
                        className="rounded-full text-[10px]"
                      >
                        {guidePkg.registry}
                      </Badge>
                    </div>
                    <DialogDescription className="text-xs">
                      {guidePkg.stack}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-5 px-6 py-5">
                {/* Step-by-Step Commands */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Step-by-Step Installation
                    </span>
                    <CopyCommandButton
                      text={guidePkg.stepsCode}
                      label="Copy Steps"
                    />
                  </div>
                  <pre className="overflow-x-auto rounded-lg border border-border/60 bg-muted/30 p-3.5 font-mono text-xs leading-relaxed text-foreground">
                    {guidePkg.stepsCode}
                  </pre>
                </div>

                {/* Included Packages */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Included Packages &amp; Features
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {guidePkg.packageGroups.map((group) => (
                      <div
                        key={group.label}
                        className="rounded-lg border border-border/60 bg-muted/20 p-2.5 text-xs"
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
                </div>

                {/* Default Seeded Accounts */}
                {guidePkg.seededAccounts && (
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
                    <div className="grid gap-1.5 text-xs sm:grid-cols-3">
                      {guidePkg.seededAccounts.map((acc) => (
                        <div
                          key={acc.email}
                          className="rounded-md border border-border/50 bg-background px-2.5 py-1.5"
                        >
                          <div className="font-medium text-foreground">
                            {acc.role}
                          </div>
                          <code className="font-mono text-[11px] text-muted-foreground">
                            {acc.email}
                          </code>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* @latest Tip */}
                {guidePkg.latestCmd && (
                  <div className="flex flex-col gap-2 rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-2">
                      <Info className="mt-0.5 size-4 shrink-0 text-primary" />
                      <p className="text-muted-foreground">
                        <span className="font-semibold text-foreground">
                          Cache tip:{" "}
                        </span>
                        Use <code className="font-mono text-foreground">{guidePkg.latestCmd}</code> right after publishing a new version.
                      </p>
                    </div>
                    <CopyCommandButton
                      text={guidePkg.latestCmd}
                      label="Copy @latest"
                    />
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
