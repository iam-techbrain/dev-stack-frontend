import * as React from "react";
import {
  Atom,
  Check,
  Copy,
  ExternalLink,
  Package,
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

interface CliPackageItem {
  id: string;
  name: string;
  stack: string;
  registry: "npm" | "PyPI";
  installCmd: string;
  url: string;
  description: string;
  highlights: string[];
  icon: typeof Atom;
}

const CLI_PACKAGES: CliPackageItem[] = [
  {
    id: "react-mvc-shadcn",
    name: "create-react-mvc-shadcn",
    stack: "React + TypeScript + shadcn/ui",
    registry: "npm",
    installCmd: "npm i create-react-mvc-shadcn",
    url: "https://www.npmjs.com/package/create-react-mvc-shadcn",
    description:
      "Scaffolds a clean MVC React frontend architecture pre-configured with Tailwind CSS and shadcn/ui components.",
    highlights: [
      "Pre-wired shadcn/ui & Tailwind setup",
      "Clean MVC folder structure ready for production",
      "Works seamlessly with Express or FastAPI backends",
    ],
    icon: Atom,
  },
  {
    id: "express-mvc-prisma",
    name: "create-express-mvc-prisma",
    stack: "Express.js + Prisma ORM",
    registry: "npm",
    installCmd: "npm i create-express-mvc-prisma",
    url: "https://www.npmjs.com/package/create-express-mvc-prisma",
    description:
      "Generates a production-ready Express.js MVC backend with Prisma ORM, modular routes, controllers, services, and PostgreSQL support.",
    highlights: [
      "Clean MVC + Prisma schema & migrations",
      "Ready for Docker, PM2, and VPS deployment",
      "Structured API responses & error handling",
    ],
    icon: Server,
  },
  {
    id: "fastapi-mvc-sqlalchemy",
    name: "create-fastapi-mvc-sqlalchemy",
    stack: "FastAPI + SQLAlchemy ORM",
    registry: "PyPI",
    installCmd: "pip install create-fastapi-mvc-sqlalchemy",
    url: "https://pypi.org/project/create-fastapi-mvc-sqlalchemy/",
    description:
      "Python CLI package to scaffold a clean FastAPI MVC backend powered by SQLAlchemy, Pydantic validation, and modular routers.",
    highlights: [
      "Async-ready FastAPI + SQLAlchemy models",
      "Automatic Swagger /docs & Pydantic schemas",
      "Clean separation of routers, services & models",
    ],
    icon: Zap,
  },
];

function CopyCommandButton({ text }: { text: string }) {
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
      {copied ? "Copied" : "Copy"}
    </Button>
  );
}

export function CliPackagesPage() {
  return (
    <div className="space-y-5 pb-10">
      {/* Top 3 Monochrome KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="rounded-xl border-border/70 bg-card shadow-none">
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-muted/40">
                <Terminal className="size-4 text-foreground" />
              </div>
              <span className="text-2xl font-bold tracking-tight">3 CLIs</span>
            </div>
            <div className="space-y-0.5">
              <div className="text-sm font-medium text-foreground">
                Official Starter Packages
              </div>
              <p className="text-xs text-muted-foreground">
                React, Express &amp; FastAPI MVC generators
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border/70 bg-card shadow-none">
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-muted/40">
                <Package className="size-4 text-foreground" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                npm + pip
              </span>
            </div>
            <div className="space-y-0.5">
              <div className="text-sm font-medium text-foreground">
                Published Registries
              </div>
              <p className="text-xs text-muted-foreground">
                2 packages on npm &amp; 1 package on PyPI
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border/70 bg-card shadow-none">
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-muted/40">
                <Server className="size-4 text-foreground" />
              </div>
              <span className="text-2xl font-bold tracking-tight">MVC</span>
            </div>
            <div className="space-y-0.5">
              <div className="text-sm font-medium text-foreground">
                Production Architecture
              </div>
              <p className="text-xs text-muted-foreground">
                Prisma, SQLAlchemy &amp; shadcn/ui ready
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Header Card */}
      <Card className="rounded-xl border-border/70 bg-card shadow-none">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle className="text-xl font-bold tracking-tight sm:text-2xl">
              CLI Packages &amp; Build Commands
            </CardTitle>
            <Badge variant="outline" className="rounded-full text-[11px]">
              npm &amp; PyPI
            </Badge>
          </div>
          <CardDescription className="text-xs sm:text-sm">
            Install and scaffold your Frontend &amp; Backend MVC projects in seconds using these published CLI packages.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Package Cards */}
      <div className="grid gap-4 lg:grid-cols-3">
        {CLI_PACKAGES.map((pkg) => {
          const Icon = pkg.icon;
          return (
            <Card
              key={pkg.id}
              className="flex flex-col justify-between rounded-xl border-border/70 bg-card shadow-none"
            >
              <CardHeader className="space-y-3 pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-foreground text-background">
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
              </CardHeader>

              <CardContent className="space-y-4">
                <ul className="space-y-1.5 text-xs text-muted-foreground">
                  {pkg.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-foreground" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2 rounded-lg border border-border/60 bg-muted/30 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Install Command
                    </span>
                    <CopyCommandButton text={pkg.installCmd} />
                  </div>
                  <pre className="overflow-x-auto font-mono text-xs text-foreground">
                    {pkg.installCmd}
                  </pre>
                </div>

                <a
                  href={pkg.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-border/80 bg-background px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted/60"
                >
                  View on {pkg.registry}
                  <ExternalLink className="size-3.5 text-muted-foreground" />
                </a>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
