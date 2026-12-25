import {
  Atom,
  Boxes,
  ChevronDown,
  ChevronRight,
  CloudUpload,
  Cpu,
  FileText,
  Globe,
  Layers,
  Moon,
  Rocket,
  Server,
  Smartphone,
  Sun,
  Terminal,
  Zap,
} from "lucide-react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import { Footer } from "@/components/shared/footer";
import { useTheme } from "@/components/shared/theme-provider";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { STACK_LIST } from "@/data/stacks";
import { cn } from "@/lib/utils";
import type { StackId } from "@/types/architecture";

const SIDEBAR_SECTIONS: { label: string; ids: StackId[] }[] = [
  {
    label: "Frontend & Mobile",
    ids: ["react", "next", "flutter"],
  },
  {
    label: "Backend",
    ids: ["express", "fastapi", "laravel", "springboot"],
  },
  {
    label: "DevOps & CLI",
    ids: ["frontend-deploy", "vps-cicd", "cli-packages"],
  },
  {
    label: "Resources",
    ids: ["system-design-pdf"],
  },
];

const STACK_ICONS: Record<StackId, typeof Atom> = {
  react: Atom,
  express: Server,
  next: Globe,
  fastapi: Zap,
  laravel: Boxes,
  springboot: Cpu,
  flutter: Smartphone,
  "vps-cicd": Rocket,
  "frontend-deploy": CloudUpload,
  "cli-packages": Terminal,
  "system-design-pdf": FileText,
};

function AppSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { setOpenMobile } = useSidebar();

  const handleSelect = (path: string) => {
    navigate(path);
    document.getElementById("main-scroll-area")?.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    setOpenMobile(false);
  };

  return (
    <Sidebar collapsible="icon" variant="sidebar" className="border-r border-border/70">
      <SidebarHeader className="flex h-13 justify-center border-b border-border/70 px-3 py-0 group-data-[collapsible=icon]:px-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="default"
              tooltip="Dev-Stack"
              onClick={() => handleSelect("/react")}
              className="h-9 px-1.5 hover:bg-transparent active:bg-transparent group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0!"
            >
              <div className="flex aspect-square size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/25">
                <Layers className="size-4" />
              </div>
              <div className="grid flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate text-[13px] font-semibold tracking-tight">
                  Dev-Stack
                </span>
                <span className="truncate text-[10px] text-muted-foreground">
                  Architecture &amp; CI/CD
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="px-0 py-2">
        {SIDEBAR_SECTIONS.map((group) => {
          const items = group.ids
            .map((id) => STACK_LIST.find((s) => s.id === id))
            .filter((s): s is NonNullable<typeof s> => Boolean(s));
          if (items.length === 0) return null;

          return (
            <SidebarGroup key={group.label} className="px-2 py-1.5">
              <SidebarGroupLabel className="h-6 px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/75">
                {group.label}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="gap-0.5">
                  {items.map((stack) => {
                    const Icon = STACK_ICONS[stack.id];
                    const isActive =
                      location.pathname === stack.path ||
                      location.pathname.startsWith(`${stack.path}/`);
                    return (
                      <SidebarMenuItem key={stack.id}>
                        <SidebarMenuButton
                          isActive={isActive}
                          tooltip={stack.label}
                          onClick={() => handleSelect(stack.path)}
                          className={cn(
                            "h-8.5 rounded-lg px-2.5 text-[13px] font-medium transition-all active:scale-[0.98] group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:justify-center",
                            isActive
                              ? "bg-primary font-semibold text-primary-foreground shadow-sm shadow-primary/25 hover:bg-primary/95 hover:text-primary-foreground"
                              : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                          )}
                        >
                          <Icon
                            className={cn(
                              "size-4 shrink-0",
                              isActive
                                ? "text-primary-foreground"
                                : "text-muted-foreground"
                            )}
                          />
                          <span className="flex-1 truncate group-data-[collapsible=icon]:hidden">
                            {stack.label}
                          </span>
                          {isActive && (
                            <ChevronRight className="size-3.5 shrink-0 text-primary-foreground/80 group-data-[collapsible=icon]:hidden" />
                          )}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          );
        })}
      </SidebarContent>

      <SidebarFooter className="flex h-11 justify-center border-t border-border/70 px-3 py-0 group-data-[collapsible=icon]:px-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="sm"
              tooltip="The Code Brains • v1.0"
              onClick={() => handleSelect("/cli-packages")}
              className="h-8 rounded-lg px-1.5 text-xs text-muted-foreground hover:text-foreground group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0!"
            >
              <span className="flex size-2 shrink-0 rounded-full bg-emerald-500" />
              <span className="truncate font-medium group-data-[collapsible=icon]:hidden">
                The Code Brains
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}

export function ArchitectureDocsShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const activeStack =
    STACK_LIST.find(
      (s) =>
        location.pathname === s.path ||
        location.pathname.startsWith(`${s.path}/`)
    ) ?? STACK_LIST[0];

  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset className="flex h-svh flex-col overflow-hidden bg-muted/20">
        {/* Fixed Top Header Bar */}
        <header className="z-30 flex h-13 shrink-0 items-center justify-between gap-2 border-b border-border/70 bg-background/95 px-4 backdrop-blur-md">
          <div className="flex min-w-0 items-center gap-2.5">
            <SidebarTrigger className="-ml-1 size-8 text-muted-foreground hover:text-foreground" />
            <Breadcrumb>
              <BreadcrumbList className="text-[13px]">
                <BreadcrumbItem className="hidden sm:inline-flex">
                  <BreadcrumbLink
                    onClick={() => navigate("/react")}
                    className="cursor-pointer text-muted-foreground hover:text-foreground"
                  >
                    {activeStack.badge}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden sm:inline-flex" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="truncate font-medium text-foreground">
                    {activeStack.label}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    aria-label="Theme menu"
                    className="flex cursor-pointer items-center gap-1.5 rounded-full border border-border/70 bg-background py-1 pr-2.5 pl-2 text-xs font-medium transition-colors hover:bg-muted/60"
                  />
                }
              >
                {theme === "dark" ? (
                  <Moon className="size-3.5" />
                ) : (
                  <Sun className="size-3.5" />
                )}
                <span className="hidden sm:inline">
                  {theme === "dark" ? "Dark" : "Light"}
                </span>
                <ChevronDown className="size-3.5 text-muted-foreground" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-[11px] text-muted-foreground">
                    Appearance
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => {
                    if (theme !== "light") toggleTheme();
                  }}
                >
                  <Sun className="size-3.5" />
                  Light Mode
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    if (theme !== "dark") toggleTheme();
                  }}
                >
                  <Moon className="size-3.5" />
                  Dark Mode
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Scrollable Main Content Area (Full Width, Thin Scrollbar) */}
        <main
          id="main-scroll-area"
          className="thin-scrollbar flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6"
        >
          <div className="w-full">
            <Outlet />
          </div>
        </main>

        {/* Fixed Bottom Footer */}
        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
}
