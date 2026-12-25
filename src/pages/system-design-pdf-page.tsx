import { Download, ExternalLink, FileText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const PDF_FILENAME =
  "the_code_brains–system_design_structure_and_production_architecture.pdf";
const PDF_URL = encodeURI(`/${PDF_FILENAME}`);

export function SystemDesignPdfPage() {
  return (
    <div className="space-y-4 pb-6">
      {/* Header Toolbar Card */}
      <Card className="rounded-xl border-border/70 bg-card shadow-none">
        <CardHeader className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/25">
              <FileText className="size-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-lg font-bold tracking-tight sm:text-xl">
                  System Design &amp; Production Architecture
                </CardTitle>
                <Badge variant="secondary" className="rounded-full text-[11px]">
                  PDF Guide
                </Badge>
              </div>
              <CardDescription className="truncate text-xs sm:text-sm">
                The Code Brains — Complete System Design Structure &amp; Production Architecture
              </CardDescription>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <a
              href={PDF_URL}
              download={PDF_FILENAME}
              className="inline-flex h-8.5 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground shadow-sm shadow-primary/25 transition-all hover:bg-primary/95 active:scale-[0.98]"
            >
              <Download className="size-3.5" />
              Download PDF
            </a>
            <a
              href={PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8.5 items-center justify-center gap-1.5 rounded-lg border border-border/80 bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted/60"
            >
              <ExternalLink className="size-3.5 text-muted-foreground" />
              Open Fullscreen
            </a>
          </div>
        </CardHeader>
      </Card>

      {/* Embedded In-App PDF Viewer */}
      <Card className="overflow-hidden rounded-xl border-border/70 bg-card shadow-none">
        <CardContent className="p-0">
          <div className="h-[calc(100vh-14.5rem)] min-h-[620px] w-full bg-muted/30">
            <iframe
              title="The Code Brains System Design and Production Architecture PDF"
              src={`${PDF_URL}#view=FitH`}
              className="h-full w-full border-0"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
