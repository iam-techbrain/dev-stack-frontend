import * as React from "react";
import {
  Activity,
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  FileCode2,
  FolderTree,
  GitBranch,
  HeartPulse,
  Lock,
  Package,
  RotateCcw,
  Server,
  ShieldAlert,
  ShieldCheck,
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
import { loadStackKnowledge } from "@/data/knowledge/loader";
import { ARCHITECTURE_SECTIONS } from "@/data/stacks";
import {
  EMERGENCY_COMMANDS,
  FAILURE_SCENARIOS,
  VPS_CONFIG_SNIPPETS,
  VPS_PIPELINE_STEPS,
  VPS_TOOLS_PACKAGES,
} from "@/data/vps-cicd";
import { CursorPromptCard } from "@/features/architecture/components/cursor-prompt-card";
import { TreeCard } from "@/features/architecture/components/tree-card";
import { cn } from "@/lib/utils";
import type { StackKnowledge } from "@/types/architecture";

const StackKnowledgeView = React.lazy(
  () => import("@/features/architecture/components/stack-knowledge-view")
);

type ActiveVpsTab =
  | "overview"
  | "tools"
  | "failures"
  | "folder"
  | "configs"
  | "prompt"
  | "knowledge";

const TAB_ITEMS: { id: ActiveVpsTab; label: string; icon: typeof Activity }[] = [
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

export function VpsCicdPage() {
  const section = ARCHITECTURE_SECTIONS["vps-cicd"];
  const [activeTab, setActiveTab] = React.useState<ActiveVpsTab>("overview");
  const [knowledge, setKnowledge] = React.useState<StackKnowledge | null>(null);

  React.useEffect(() => {
    if (activeTab !== "knowledge" || knowledge) return;
    let cancelled = false;
    loadStackKnowledge("vps-cicd").then((data) => {
      if (!cancelled) setKnowledge(data);
    });
    return () => {
      cancelled = true;
    };
  }, [activeTab, knowledge]);

  return (
    <div className="space-y-5 pb-10">
      {/* Top 3 Monochrome KPI Cards (AdminCN Style) */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="rounded-xl border-border/70 bg-card shadow-none">
          <CardContent className="p-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-muted/40">
                <Zap className="size-4 text-foreground" />
              </div>
              <span className="text-2xl font-bold tracking-tight">0 ms</span>
            </div>
            <div className="space-y-0.5">
              <div className="text-sm font-medium text-foreground">
                Zero-Downtime Reload
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">PM2 Cluster</span>{" "}
                graceful traffic switch
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border/70 bg-card shadow-none">
          <CardContent className="p-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-muted/40">
                <HeartPulse className="size-4 text-foreground" />
              </div>
              <span className="text-2xl font-bold tracking-tight">5x</span>
            </div>
            <div className="space-y-0.5">
              <div className="text-sm font-medium text-foreground">
                Health Probe Retries
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">/health</span>{" "}
                checks app + database
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border/70 bg-card shadow-none">
          <CardContent className="p-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-muted/40">
                <RotateCcw className="size-4 text-foreground" />
              </div>
              <span className="text-2xl font-bold tracking-tight">&lt; 2s</span>
            </div>
            <div className="space-y-0.5">
              <div className="text-sm font-medium text-foreground">
                Auto-Rollback Speed
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">trap ERR</span>{" "}
                restores last release
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Clean Page Title + Segmented Tab Bar */}
      <Card className="rounded-xl border-border/70 bg-card shadow-none">
        <CardContent className="p-5 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
                  {section.title}
                </h1>
                <Badge
                  variant="outline"
                  className="rounded-full border-border/80 text-[11px] font-medium"
                >
                  Backend Only
                </Badge>
              </div>
              <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {section.whatIsIt}
              </p>
            </div>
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

      {/* TAB 1: OVERVIEW (AdminCN Bento Grid + Pipeline Table) */}
      {activeTab === "overview" && (
        <div className="space-y-5">
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Left Insight Card (4 cols) */}
            <div className="space-y-4 lg:col-span-4">
              <Card className="rounded-xl border-border/70 bg-card shadow-none">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-sm font-semibold">
                        Pipeline Insight
                      </CardTitle>
                      <CardDescription className="text-xs">
                        Automated on every push to main
                      </CardDescription>
                    </div>
                    <div className="flex size-9 items-center justify-center rounded-lg bg-foreground text-background">
                      <GitBranch className="size-4" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 pt-1">
                  <div className="flex items-end justify-between border-t border-border/60 pt-3">
                    <div>
                      <div className="text-xs text-muted-foreground">
                        CI/CD Stages
                      </div>
                      <div className="text-2xl font-bold tracking-tight">
                        6 Steps
                      </div>
                    </div>
                    <div className="flex items-end gap-1">
                      {[14, 20, 16, 26, 30, 24].map((h, idx) => (
                        <span
                          key={idx}
                          style={{ height: `${h}px` }}
                          className="w-1.5 rounded-full bg-foreground"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-end justify-between border-t border-border/60 pt-3">
                    <div>
                      <div className="text-xs text-muted-foreground">
                        Rollback History Kept
                      </div>
                      <div className="text-2xl font-bold tracking-tight">
                        5 Releases
                      </div>
                    </div>
                    <div className="flex items-end gap-1">
                      {[18, 22, 16, 24, 20].map((h, idx) => (
                        <span
                          key={idx}
                          style={{ height: `${h}px` }}
                          className="w-1.5 rounded-full bg-muted-foreground/30"
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-xl border-border/70 bg-card shadow-none">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold">
                    VPS Stack Layers
                  </CardTitle>
                  <div className="flex items-baseline gap-2 pt-1">
                    <span className="text-2xl font-bold tracking-tight">
                      100%
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Backend Self-Healing
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 pt-2">
                  <div className="space-y-1.5 rounded-lg border border-border/60 bg-muted/20 p-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium">Nginx + Certbot SSL</span>
                      <span className="font-semibold">Port 80/443</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-muted">
                      <div className="h-1.5 w-full rounded-full bg-foreground" />
                    </div>
                  </div>

                  <div className="space-y-1.5 rounded-lg border border-border/60 bg-muted/20 p-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium">PM2 Cluster Mode</span>
                      <span className="font-semibold">127.0.0.1:4000</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-muted">
                      <div className="h-1.5 w-5/6 rounded-full bg-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Architecture Bento Card (8 cols) */}
            <Card className="rounded-xl border-border/70 bg-card shadow-none lg:col-span-8">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold">
                  Backend Deployment Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-12">
                  {/* 2x2 Sub-cards */}
                  <div className="space-y-3 md:col-span-7">
                    <div className="flex items-center gap-3 pb-1">
                      <div className="flex size-10 items-center justify-center rounded-lg bg-foreground text-background">
                        <Server className="size-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">
                          Ubuntu VPS + GitHub Actions
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Atomic releases &amp; automatic health verification
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="flex items-center gap-2.5 rounded-lg border border-border/60 bg-muted/20 p-3">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border/70 bg-background">
                          <ShieldCheck className="size-4 text-muted-foreground" />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-[11px] text-muted-foreground">
                            CI Gate
                          </div>
                          <div className="text-sm font-bold">Lint + Test</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 rounded-lg border border-border/60 bg-muted/20 p-3">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border/70 bg-background">
                          <Lock className="size-4 text-muted-foreground" />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-[11px] text-muted-foreground">
                            Firewall
                          </div>
                          <div className="text-sm font-bold">UFW + F2B</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 rounded-lg border border-border/60 bg-muted/20 p-3">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border/70 bg-background">
                          <Activity className="size-4 text-muted-foreground" />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-[11px] text-muted-foreground">
                            Memory Cap
                          </div>
                          <div className="text-sm font-bold">512 MB</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 rounded-lg border border-border/60 bg-muted/20 p-3">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border/70 bg-background">
                          <RotateCcw className="size-4 text-muted-foreground" />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-[11px] text-muted-foreground">
                            Recovery
                          </div>
                          <div className="text-sm font-bold">Auto-Revert</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Donut Ring Card */}
                  <div className="flex flex-col items-center justify-between rounded-xl border border-border/60 bg-muted/15 p-4 md:col-span-5">
                    <div className="w-full text-xs font-semibold">
                      Uptime &amp; Safety Score
                    </div>
                    <div className="relative my-2 flex size-28 items-center justify-center">
                      <svg className="size-28 -rotate-90" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="10"
                          className="text-muted"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="10"
                          strokeDasharray="251.2"
                          strokeDashoffset="25.1"
                          strokeLinecap="round"
                          className="text-foreground"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-lg font-bold tracking-tight">
                          99.9%
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          Availability
                        </span>
                      </div>
                    </div>
                    <div className="flex w-full items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        Safety Guards
                      </span>
                      <span className="font-semibold">6 / 6 Active</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Segmented Indicator Card (Cohort style) */}
                <div className="rounded-xl border border-border/60 bg-muted/15 p-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                      <div className="text-xs font-medium text-muted-foreground">
                        Failure Protection
                      </div>
                      <div className="text-3xl font-bold tracking-tight">
                        100%
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        Protected against bad builds, crashes &amp; 502s
                      </div>
                    </div>

                    <div className="flex-1 space-y-2.5 sm:max-w-md">
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        Every stage validates before traffic switches. If{" "}
                        <code className="font-mono text-foreground">/health</code>{" "}
                        fails, <code className="font-mono text-foreground">deploy.sh</code>{" "}
                        reverts immediately.
                      </p>
                      <div className="flex items-center gap-1.5">
                        {Array.from({ length: 18 }).map((_, i) => (
                          <span
                            key={i}
                            className={cn(
                              "h-5 flex-1 rounded-full",
                              i < 16 ? "bg-foreground" : "bg-muted"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Clean Pipeline Table Card */}
          <Card className="rounded-xl border-border/70 bg-card shadow-none overflow-hidden">
            <CardHeader className="border-b border-border/60 py-4">
              <CardTitle className="text-sm font-semibold">
                6-Step Auto-Deploy Pipeline &amp; Failure Behavior
              </CardTitle>
            </CardHeader>
            <div className="divide-y divide-border/60">
              {VPS_PIPELINE_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="grid gap-3 px-5 py-3.5 text-xs sm:grid-cols-12 sm:items-center"
                >
                  <div className="flex items-center gap-2.5 sm:col-span-3">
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
                  <div className="text-muted-foreground sm:col-span-2">
                    {item.actor}
                  </div>
                  <div className="text-muted-foreground sm:col-span-4">
                    {item.description}
                  </div>
                  <div className="rounded-md border border-border/60 bg-muted/30 px-2.5 py-1.5 text-[11px] text-foreground sm:col-span-3">
                    <span className="font-semibold">If fails: </span>
                    {item.onFailure}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* TAB 2: TOOLS & PACKAGES */}
      {activeTab === "tools" && (
        <Card className="rounded-xl border-border/70 bg-card shadow-none">
          <CardHeader className="border-b border-border/60">
            <CardTitle className="text-base font-semibold">
              Required Tools &amp; Packages (VPS + CI/CD)
            </CardTitle>
            <CardDescription className="text-xs">
              Install these on your Ubuntu/Debian VPS and configure in GitHub for production backend auto-deployment.
            </CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-border/60 p-0">
            {VPS_TOOLS_PACKAGES.map((tool) => (
              <div key={tool.name} className="space-y-2.5 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold">{tool.name}</h3>
                    <Badge
                      variant="outline"
                      className="rounded-full text-[11px]"
                    >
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

      {/* TAB 3: FAILURE MANAGEMENT */}
      {activeTab === "failures" && (
        <div className="space-y-4">
          <Card className="rounded-xl border-border/70 bg-card shadow-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <ShieldAlert className="size-4" />
                Backend Failure Management &amp; Auto-Recovery
              </CardTitle>
              <CardDescription className="text-xs">
                How every crash, bad deploy, 502 error, or disk-full incident is handled automatically and manually.
              </CardDescription>
            </CardHeader>
          </Card>

          {FAILURE_SCENARIOS.map((item) => (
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
                  <Badge
                    variant="outline"
                    className="rounded-full text-[11px]"
                  >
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
                      Manual Recovery Command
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

          {/* 30-Second Emergency Recovery Cheat Sheet */}
          <Card className="rounded-xl border-border/70 bg-card shadow-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <Terminal className="size-4" />
                30-Second Emergency Recovery Cheat-Sheet
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {EMERGENCY_COMMANDS.map((cmd) => (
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

      {/* TAB 4: VPS LAYOUT */}
      {activeTab === "folder" && (
        <TreeCard
          id="tree-vps-cicd"
          title="Repo CI/CD + VPS Atomic Release Directory Structure"
          badge="VPS + GitHub"
          tree={section.tree}
          rawTree={section.rawTree}
          resetKey={section.id}
        />
      )}

      {/* TAB 5: CONFIGS & SCRIPTS */}
      {activeTab === "configs" && (
        <div className="space-y-4">
          {VPS_CONFIG_SNIPPETS.map((snippet) => (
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
                Loading VPS CI/CD deep knowledge...
              </CardContent>
            </Card>
          }
        >
          {knowledge ? (
            <StackKnowledgeView section={section} knowledge={knowledge} />
          ) : (
            <Card className="rounded-xl border-border/70 bg-card shadow-none">
              <CardContent className="p-6 text-sm text-muted-foreground">
                Loading VPS CI/CD deep knowledge...
              </CardContent>
            </Card>
          )}
        </React.Suspense>
      )}
    </div>
  );
}
