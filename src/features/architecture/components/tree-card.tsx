import * as React from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  FileCode2,
  Folder,
  FolderOpen,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { FileExt, TreeNode } from "@/types/architecture";

interface TreeCardProps {
  id?: string;
  title: string;
  badge: string;
  badgeClass?: string;
  tree: TreeNode;
  rawTree: string;
  resetKey: string;
}

const FILE_EXT_COLORS: Record<FileExt, string> = {
  ts: "text-sky-600 dark:text-sky-400",
  js: "text-amber-600 dark:text-yellow-400",
  py: "text-teal-600 dark:text-teal-400",
  php: "text-rose-600 dark:text-rose-400",
  java: "text-green-600 dark:text-green-400",
  dart: "text-blue-600 dark:text-blue-400",
  yaml: "text-purple-600 dark:text-purple-400",
  sh: "text-emerald-600 dark:text-emerald-400",
  conf: "text-orange-600 dark:text-orange-400",
};

export function TreeCard({
  id,
  title,
  badge,
  badgeClass,
  tree,
  rawTree,
  resetKey,
}: TreeCardProps) {
  const [collapsedPaths, setCollapsedPaths] = React.useState<Set<string>>(
    () => new Set()
  );
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    setCollapsedPaths(new Set());
    setCopied(false);
  }, [resetKey]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawTree);
    } catch {
      const el = document.createElement("textarea");
      el.value = rawTree;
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

  const toggleFolder = (path: string) => {
    setCollapsedPaths((prev) => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  };

  const renderNode = (node: TreeNode, parentPath = "") => {
    const fullPath = parentPath ? `${parentPath}${node.name}` : node.name;
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const isCollapsed = collapsedPaths.has(fullPath);

    return (
      <li key={fullPath} className="select-none">
        <div
          role="treeitem"
          aria-expanded={hasChildren ? !isCollapsed : undefined}
          onClick={() => hasChildren && toggleFolder(fullPath)}
          className={cn(
            "flex items-center gap-2 rounded-md px-2 py-1 font-mono text-[13px] transition-colors",
            hasChildren && "cursor-pointer hover:bg-muted/80"
          )}
        >
          {hasChildren ? (
            <span className="flex size-4 shrink-0 items-center justify-center text-muted-foreground">
              {isCollapsed ? (
                <ChevronRight className="size-3.5" />
              ) : (
                <ChevronDown className="size-3.5" />
              )}
            </span>
          ) : (
            <span className="size-4 shrink-0" />
          )}

          {node.type === "folder" ? (
            isCollapsed || !hasChildren ? (
              <Folder className="size-4 shrink-0 text-amber-500 dark:text-amber-400" />
            ) : (
              <FolderOpen className="size-4 shrink-0 text-amber-500 dark:text-amber-400" />
            )
          ) : (
            <FileCode2
              className={cn(
                "size-4 shrink-0",
                node.ext
                  ? FILE_EXT_COLORS[node.ext]
                  : "text-muted-foreground"
              )}
            />
          )}

          <span className="font-semibold text-foreground whitespace-nowrap">
            {node.name}
          </span>

          {node.comment && (
            <span className="ml-1 text-xs font-normal text-muted-foreground">
              # {node.comment}
            </span>
          )}
        </div>

        {hasChildren && !isCollapsed && (
          <ul
            role="group"
            className="ml-3.5 mt-0.5 space-y-0.5 border-l border-dashed border-border pl-3.5"
          >
            {node.children!.map((child) => renderNode(child, fullPath))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <section id={id} className="scroll-mt-20">
      <Card className="overflow-hidden py-0 gap-0 shadow-xs">
        <Tabs defaultValue="tree" className="gap-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/40 px-4 py-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-sm font-semibold tracking-tight sm:text-base">
                {title}
              </h2>
              <Badge variant="outline" className={badgeClass}>
                {badge}
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              <TabsList>
                <TabsTrigger value="tree">Tree</TabsTrigger>
                <TabsTrigger value="raw">Raw</TabsTrigger>
              </TabsList>

              <Button variant="outline" size="sm" onClick={handleCopy}>
                {copied ? (
                  <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="size-3.5" />
                )}
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
          </div>

          <TabsContent value="tree" className="mt-0">
            <ScrollArea className="w-full">
              <div className="p-4">
                <ul role="tree" className="space-y-0.5">
                  {renderNode(tree)}
                </ul>
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="raw" className="mt-0">
            <ScrollArea className="w-full">
              <pre className="bg-muted/30 p-4 font-mono text-[13px] leading-7 text-foreground overflow-x-auto">
                <code>{rawTree}</code>
              </pre>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </Card>
    </section>
  );
}
