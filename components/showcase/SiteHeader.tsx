import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { QuickJump } from "./QuickJump";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/92 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-3 sm:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[40px] min-w-0 items-center gap-2.5 rounded-lg pr-1 font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
        >
          <BrandMark className="h-7 w-7 shrink-0" />
          <span className="truncate text-base font-bold">Drone Hub</span>
          <span className="hidden rounded-full border border-border bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-muted sm:inline-block">
            @dostal/framework
          </span>
        </Link>

        <nav aria-label="Primary" className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center rounded-lg px-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-foreground"
          >
            Components
          </Link>
          <Link
            href="/docs"
            className="inline-flex min-h-[40px] items-center rounded-lg px-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-foreground"
          >
            Docs
          </Link>
          <a
            href="https://github.com/mdostal/drone-hub"
            target="_blank"
            rel="noreferrer"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent sm:inline-flex"
          >
            GitHub
          </a>
          <QuickJump />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
