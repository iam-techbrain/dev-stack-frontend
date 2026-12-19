import * as React from "react";
import {
  BookOpen,
  CheckCircle2,
  FolderTree,
  Home,
  LayoutTemplate,
  Sparkles,
  Workflow,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { loadStackKnowledge } from "@/data/knowledge/loader";
import { CursorPromptCard } from "@/features/architecture/components/cursor-prompt-card";
import { TreeCard } from "@/features/architecture/components/tree-card";
import { cn } from "@/lib/utils";
import type { ArchitectureSection, StackKnowledge } from "@/types/architecture";

const StackKnowledgeView = React.lazy(
  () => import("@/features/architecture/components/stack-knowledge-view")
);

interface StackPageViewProps {
  section: ArchitectureSection;
}

type ActiveSectionView =
  | "overview"
  | "folder"
  | "landing"
  | "prompt"
  | "knowledge";

export function StackPageView({ section }: StackPageViewProps) {
  const [activeView, setActiveView] =
    React.useState<ActiveSectionView>("overview");
  const [knowledge, setKnowledge] = React.useState<StackKnowledge | null>(null);

  // Reset tab & knowledge when switching stacks in the sidebar
  React.useEffect(() => {
    setActiveView("overview");
    setKnowledge(null);
  }, [section.id]);

  // Lazy-load ONLY this stack's knowledge chunk when Knowledge tab is opened
  React.useEffect(() => {
    if (activeView !== "knowledge" || knowledge) return;

    let cancelled = false;
    loadStackKnowledge(section.id).then((data) => {
      if (!cancelled) {
        setKnowledge(data);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [activeView, knowledge, section.id]);

  return (
    <div className="space-y-6 pb-10">
      {/* Hero Header Card + Segmented Tab Switcher */}
      <Card className="overflow-hidden rounded-xl border-border/70 bg-card shadow-none">
        <CardContent className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="rounded-full border-border/80 text-[11px]">
              {section.badge}
            </Badge>
            <Badge variant="secondary" className="rounded-full text-[11px]">
              {section.kind}
            </Badge>
            <Badge variant="secondary" className="rounded-full font-mono text-[11px]">
              {section.path}
            </Badge>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              {section.title}
            </h1>
            <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {section.whatIsIt}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-border/60 bg-muted/40 p-1">
            <Button
              variant={activeView === "overview" ? "default" : "ghost"}
              size="sm"
              className={cn(
                "h-7.5 rounded-md px-3 text-xs transition-all active:scale-[0.97]",
                activeView === "overview" && "shadow-sm shadow-primary/25"
              )}
              onClick={() => setActiveView("overview")}
            >
              <Home className="size-3.5" />
              Overview
            </Button>

            <Button
              variant={activeView === "folder" ? "default" : "ghost"}
              size="sm"
              className={cn(
                "h-7.5 rounded-md px-3 text-xs transition-all active:scale-[0.97]",
                activeView === "folder" && "shadow-sm shadow-primary/25"
              )}
              onClick={() => setActiveView("folder")}
            >
              <FolderTree className="size-3.5" />
              Folder Structure
            </Button>

            {section.landingStructure && (
              <Button
                variant={activeView === "landing" ? "default" : "ghost"}
                size="sm"
                className={cn(
                  "h-7.5 rounded-md px-3 text-xs transition-all active:scale-[0.97]",
                  activeView === "landing" && "shadow-sm shadow-primary/25"
                )}
                onClick={() => setActiveView("landing")}
              >
                <LayoutTemplate className="size-3.5" />
                Landing Page Structure
              </Button>
            )}

            <Button
              variant={activeView === "prompt" ? "default" : "ghost"}
              size="sm"
              className={cn(
                "h-7.5 rounded-md px-3 text-xs transition-all active:scale-[0.97]",
                activeView === "prompt" && "shadow-sm shadow-primary/25"
              )}
              onClick={() => setActiveView("prompt")}
            >
              <Sparkles className="size-3.5" />
              Cursor Prompt
            </Button>

            <Button
              variant={activeView === "knowledge" ? "default" : "ghost"}
              size="sm"
              className={cn(
                "h-7.5 rounded-md px-3 text-xs transition-all active:scale-[0.97]",
                activeView === "knowledge" && "shadow-sm shadow-primary/25"
              )}
              onClick={() => setActiveView("knowledge")}
            >
              <BookOpen className="size-3.5" />
              {section.label} Knowledge
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Default Home Overview */}
      {activeView === "overview" && (
        <div className="space-y-6">
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Workflow className="size-4 text-muted-foreground" />
              <h2>How {section.label} Works</h2>
            </div>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
              {section.howItWorks.map((step) => (
                <Card key={step.title} className="py-4 gap-2 shadow-xs">
                  <CardHeader className="px-4 pb-0">
                    <CardTitle className="text-sm font-semibold">
                      {step.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-4">
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <Card className="py-4 gap-3 shadow-xs">
            <CardHeader className="px-5 pb-0">
              <CardTitle className="text-sm font-semibold">
                Key Strengths of {section.label}
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-2.5 px-5 sm:grid-cols-2">
              {section.strengths.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 rounded-lg border bg-muted/25 px-3 py-2.5 text-xs leading-relaxed text-foreground sm:text-[13px]"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{point}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Only Folder Structure */}
      {activeView === "folder" && (
        <TreeCard
          id="folder-structure"
          title={section.title}
          badge="Universal Structure"
          badgeClass={section.badgeClass}
          tree={section.tree}
          rawTree={section.rawTree}
          resetKey={`${section.id}-main`}
        />
      )}

      {/* Only Landing Page Structure */}
      {activeView === "landing" && section.landingStructure && (
        <TreeCard
          id="landing-structure"
          title={section.landingStructure.title}
          badge={section.landingStructure.badge}
          badgeClass={section.badgeClass}
          tree={section.landingStructure.tree}
          rawTree={section.landingStructure.rawTree}
          resetKey={`${section.id}-landing`}
        />
      )}

      {/* Only Cursor Prompt */}
      {activeView === "prompt" && (
        <CursorPromptCard config={section.cursorPrompt} resetKey={section.id} />
      )}

      {/* Only Knowledge & History (Lazy-Loaded) */}
      {activeView === "knowledge" && (
        <React.Suspense
          fallback={
            <Card className="shadow-xs">
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                Loading {section.label} knowledge...
              </CardContent>
            </Card>
          }
        >
          {knowledge ? (
            <StackKnowledgeView section={section} knowledge={knowledge} />
          ) : (
            <Card className="shadow-xs">
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                Loading {section.label} knowledge...
              </CardContent>
            </Card>
          )}
        </React.Suspense>
      )}
    </div>
  );
}
