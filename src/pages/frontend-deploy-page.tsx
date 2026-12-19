import * as React from "react";
import {
  Activity,
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  CloudUpload,
  Copy,
  FileCode2,
  FolderTree,
  GitBranch,
  Globe,
  Package,
  RotateCcw,
  ShieldAlert,
  Sparkles,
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
  FRONTEND_CONFIG_SNIPPETS,
  FRONTEND_EMERGENCY_COMMANDS,
  FRONTEND_FAILURE_SCENARIOS,
  FRONTEND_PIPELINE_STEPS,
  FRONTEND_TOOLS_PACKAGES,
} from "@/data/frontend-deploy";
import { loadStackKnowledge } from "@/data/knowledge/loader";
import { ARCHITECTURE_SECTIONS } from "@/data/stacks";
import { CursorPromptCard } from "@/features/architecture/components/cursor-prompt-card";
import { TreeCard } from "@/features/architecture/components/tree-card";
import { cn } from "@/lib/utils";
import type { StackKnowledge } from "@/types/architecture";

const StackKnowledgeView = React.lazy(
  () => import("@/features/architecture/components/stack-knowledge-view")
);

type ActiveTab =
  | "overview"
  | "tools"
  | "failures"
  | "folder"
  | "configs"
  | "prompt"
  | "knowledge";

const TAB_ITEMS: { id: ActiveTab; label: string; icon: typeof Activity }[] = [
  { id: "overview", label: "Overview", icon: Activity },
  { id: "tools", label: "Tools & Packages", icon: Package },
  { id: "failures", label: "Failure Management", icon: ShieldAlert },
  { id: "folder", label: "VPS Layout", icon: FolderTree },
  { id: "configs", label: "Configs & Scripts", icon: FileCode2 },
  { id: "prompt", label: "Cursor Prompt", icon: Sparkles },
  { id: "knowledge", label: "Knowledge", icon: BookOpen },
];

function CopySnippetButton({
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

export function FrontendDeployPage() {
  const section = ARCHITECTURE_SECTIONS["frontend-deploy"];
  const [activeTab, setActiveTab] = React.useState<ActiveTab>("overview");
  const [knowledge, setKnowledge] = React.useState<StackKnowledge | null>(null);

  React.useEffect(() => {
    if (activeTab !== "knowledge" || knowledge) return;
    let cancelled = false;
    loadStackKnowledge("frontend-deploy").then((data) => {
      if (!cancelled) setKnowledge(data);
    });
    return () => {
      cancelled = true;
    };
  }, [activeTab, knowledge]);

  return (
    <div className="space-y-5 pb-10">
      {/* Top 3 Monochrome KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="rounded-xl border-border/70 bg-card shadow-none">
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-muted/40">
                <CloudUpload className="size-4 text-foreground" />
              </div>
              <span className="text-2xl font-bold tracking-tight">CI Build</span>
            </div>
            <div className="space-y-0.5">
              <div className="text-sm font-medium text-foreground">
                Zero VPS RAM Load
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">GitHub Runner</span>{" "}
                compiles dist/ safely
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border/70 bg-card shadow-none">
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-muted/40">
                <Zap className="size-4 text-foreground" />
              </div>
              <span className="text-2xl font-bold tracking-tight">1 Year</span>
            </div>
            <div className="space-y-0.5">
              <div className="text-sm font-medium text-foreground">
                Immutable Asset Cache
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">no-cache</span> on
                index.html prevents 404s
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border/70 bg-card shadow-none">
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-muted/40">
                <RotateCcw className="size-4 text-foreground" />
              </div>
              <span className="text-2xl font-bold tracking-tight">5 Releases</span>
            </div>
            <div className="space-y-0.5">
              <div className="text-sm font-medium text-foreground">
                Instant Symlink Rollback
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">current</span>{" "}
                reverts in &lt; 1 second
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Header + Segmented Tabs */}
      <Card className="rounded-xl border-border/70 bg-card shadow-none">
        <CardContent className="space-y-4 p-5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
                {section.title}
              </h1>
              <Badge
                variant="outline"
                className="rounded-full border-border/80 text-[11px] font-medium"
              >
                Frontend Only
              </Badge>
            </div>
            <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {section.whatIsIt}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-border/60 bg-muted/40 p-1">
            {TAB_ITEMS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all active:scale-[0.97]",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm shadow-primary/25"
                      : "text-muted-foreground hover:bg-background/70 hover:text-foreground"
                  )}
                >
                  <Icon className="size-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* TAB 1: OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-5">
          <div className="grid gap-4 lg:grid-cols-12">
            <Card className="rounded-xl border-border/70 bg-card shadow-none lg:col-span-4">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <CardTitle className="text-sm font-semibold">
                      Frontend CI/CD Flow
                    </CardTitle>
                    <CardDescription className="text-xs">
                      React / Vite / Next.js Auto-Deploy
                    </CardDescription>
                  </div>
                  <div className="flex size-9 items-center justify-center rounded-lg bg-foreground text-background">
                    <GitBranch className="size-4" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 pt-1">
                {section.strengths.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2 rounded-lg border border-border/60 bg-muted/20 p-3 text-xs"
                  >
                    <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-foreground" />
                    <span className="text-muted-foreground">{point}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="overflow-hidden rounded-xl border-border/70 bg-card shadow-none lg:col-span-8">
              <CardHeader className="border-b border-border/60 py-4">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                  <Globe className="size-4" />
                  6-Step Frontend Auto-Deploy Pipeline
                </CardTitle>
              </CardHeader>
              <div className="divide-y divide-border/60">
                {FRONTEND_PIPELINE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="grid gap-2 px-5 py-3 text-xs sm:grid-cols-12 sm:items-center"
                  >
                    <div className="flex items-center gap-2 sm:col-span-4">
                      <Badge
                        variant="secondary"
                        className="rounded-md font-mono text-[11px]"
                      >
                        {item.step}
                      </Badge>
                      <span className="font-semibold text-foreground">
                        {item.title}
                      </span>
                    </div>
                    <div className="text-muted-foreground sm:col-span-4">
                      {item.description}
                    </div>
                    <div className="rounded-md border border-border/60 bg-muted/30 px-2.5 py-1.5 text-[11px] sm:col-span-4">
                      <span className="font-semibold">If fails: </span>
                      {item.onFailure}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* TAB 2: TOOLS */}
      {activeTab === "tools" && (
        <Card className="rounded-xl border-border/70 bg-card shadow-none">
          <CardHeader className="border-b border-border/60">
            <CardTitle className="text-base font-semibold">
              Required Tools &amp; Packages (Frontend CI/CD)
            </CardTitle>
            <CardDescription className="text-xs">
              Tools for building in GitHub Actions and serving static or SSR frontends with SSL and caching.
            </CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-border/60 p-0">
            {FRONTEND_TOOLS_PACKAGES.map((tool) => (
              <div key={tool.name} className="space-y-2.5 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold">{tool.name}</h3>
                    <Badge variant="outline" className="rounded-full text-[11px]">
                      {tool.category}
                    </Badge>
                    <Badge
                      variant={
                        tool.required === "Essential" ? "default" : "secondary"
                      }
                      className="rounded-full text-[11px]"
                    >
                      {tool.required}
                    </Badge>
                  </div>
                  <CopySnippetButton text={tool.installCmd} label="Copy Cmd" />
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {tool.purpose}
                </p>
                <pre className="overflow-x-auto rounded-lg border border-border/60 bg-muted/30 px-3 py-2 font-mono text-xs text-foreground">
                  {tool.installCmd}
                </pre>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* TAB 3: FAILURES */}
      {activeTab === "failures" && (
        <div className="space-y-4">
          {FRONTEND_FAILURE_SCENARIOS.map((item) => (
            <Card
              key={item.id}
              className="rounded-xl border-border/70 bg-card shadow-none"
            >
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle className="flex items-center gap-2 text-sm font-semibold sm:text-base">
                    <AlertTriangle className="size-4 shrink-0 text-muted-foreground" />
                    {item.title}
                  </CardTitle>
                  <Badge variant="outline" className="rounded-full text-[11px]">
                    {item.severity} Risk
                  </Badge>
                </div>
                <CardDescription className="text-xs">
                  {item.symptom}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="rounded-lg border border-border/60 bg-muted/30 p-3 text-xs leading-relaxed sm:text-sm">
                  <span className="font-semibold text-foreground">
                    Automatic Handling:{" "}
                  </span>
                  <span className="text-muted-foreground">
                    {item.autoHandling}
                  </span>
                </div>
                <ul className="space-y-1.5">
                  {item.preventionSteps.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2 text-xs text-muted-foreground sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-foreground" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Recovery Command
                    </span>
                    <CopySnippetButton
                      text={item.recoveryCommand}
                      label="Copy Fix"
                    />
                  </div>
                  <pre className="overflow-x-auto rounded-lg border border-border/60 bg-muted/30 px-3 py-2 font-mono text-xs">
                    {item.recoveryCommand}
                  </pre>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="rounded-xl border-border/70 bg-card shadow-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <Terminal className="size-4" />
                Frontend Emergency Recovery Cheat-Sheet
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {FRONTEND_EMERGENCY_COMMANDS.map((cmd) => (
                <div
                  key={cmd.label}
                  className="flex flex-col justify-between space-y-2 rounded-lg border border-border/60 bg-muted/20 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold">{cmd.label}</span>
                    <CopySnippetButton text={cmd.command} />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {cmd.whenToUse}
                  </p>
                  <pre className="overflow-x-auto rounded-md border border-border/60 bg-background px-2.5 py-2 font-mono text-[11px]">
                    {cmd.command}
                  </pre>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB 4: LAYOUT */}
      {activeTab === "folder" && (
        <TreeCard
          id="tree-frontend-deploy"
          title="Frontend CI/CD + VPS Atomic dist/ Structure"
          badge="VPS + GitHub"
          tree={section.tree}
          rawTree={section.rawTree}
          resetKey={section.id}
        />
      )}

      {/* TAB 5: CONFIGS */}
      {activeTab === "configs" && (
        <div className="space-y-4">
          {FRONTEND_CONFIG_SNIPPETS.map((snippet) => (
            <Card
              key={snippet.id}
              className="overflow-hidden rounded-xl border-border/70 bg-card shadow-none"
            >
              <CardHeader className="flex flex-col gap-2 border-b border-border/60 bg-muted/20 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="rounded-full text-[11px]"
                    >
                      {snippet.badge}
                    </Badge>
                    <code className="font-mono text-xs text-muted-foreground">
                      {snippet.filename}
                    </code>
                  </div>
                  <CardTitle className="text-sm font-semibold sm:text-base">
                    {snippet.title}
                  </CardTitle>
                  <CardDescription className="text-xs">
                    {snippet.description}
                  </CardDescription>
                </div>
                <CopySnippetButton text={snippet.code} label="Copy File" />
              </CardHeader>
              <CardContent className="p-0">
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
                  {snippet.code}
                </pre>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* TAB 6: CURSOR PROMPT */}
      {activeTab === "prompt" && (
        <CursorPromptCard
          config={section.cursorPrompt}
          resetKey={section.id}
        />
      )}

      {/* TAB 7: KNOWLEDGE */}
      {activeTab === "knowledge" && (
        <React.Suspense
          fallback={
            <Card className="rounded-xl border-border/70 bg-card shadow-none">
              <CardContent className="p-6 text-sm text-muted-foreground">
                Loading Frontend CI/CD deep knowledge...
              </CardContent>
            </Card>
          }
        >
          {knowledge ? (
            <StackKnowledgeView section={section} knowledge={knowledge} />
          ) : (
            <Card className="rounded-xl border-border/70 bg-card shadow-none">
              <CardContent className="p-6 text-sm text-muted-foreground">
                Loading Frontend CI/CD deep knowledge...
              </CardContent>
            </Card>
          )}
        </React.Suspense>
      )}
    </div>
  );
}
