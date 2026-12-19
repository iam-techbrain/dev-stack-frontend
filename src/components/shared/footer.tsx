export function Footer() {
  return (
    <footer className="flex h-11 shrink-0 items-center border-t border-border/70 bg-background/95 px-4 backdrop-blur-md sm:px-6">
      <div className="flex w-full items-center justify-between gap-2 text-xs text-muted-foreground">
        <p className="truncate">
          &copy; {new Date().getFullYear()} Dev-Stack. All rights reserved.
        </p>
        <p className="shrink-0">
          Developed by{" "}
          <span className="font-semibold text-foreground">The Code Brains</span>
        </p>
      </div>
    </footer>
  );
}
