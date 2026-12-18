"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "./cx";

export interface NavStripItem {
  name: string;
  href: string;
}

export interface NavStripProps {
  items: readonly NavStripItem[];
}

export function NavStrip({ items }: NavStripProps) {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const activeIndex = items.findIndex((item) => pathname === item.href);

  function scrollRail(dir: -1 | 1) {
    listRef.current?.scrollBy({ left: dir * 240, behavior: "smooth" });
  }

  return (
    <nav aria-label="Components" className="relative border-b border-border bg-surface/70">
      <div className="relative mx-auto flex max-w-5xl items-center px-2 sm:px-6">
        <button
          type="button"
          onClick={() => scrollRail(-1)}
          aria-label="Scroll component bar left"
          className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-xs text-muted transition-colors hover:border-accent hover:text-foreground sm:inline-flex"
        >
          ‹
        </button>

        <div className="relative min-w-0 flex-1 overflow-hidden">
          <ul
            ref={listRef}
            className="flex snap-x snap-mandatory list-none gap-1 overflow-x-auto px-2 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <li key={item.name} className="shrink-0 snap-start">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "inline-flex min-h-[38px] items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition-colors sm:text-sm",
                      active
                        ? "bg-accent/15 font-semibold text-accent ring-1 ring-inset ring-accent/40"
                        : "text-muted hover:bg-surface hover:text-foreground",
                    )}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-surface to-transparent"
          />
        </div>

        <button
          type="button"
          onClick={() => scrollRail(1)}
          aria-label="Scroll component bar right"
          className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-xs text-muted transition-colors hover:border-accent hover:text-foreground sm:inline-flex"
        >
          ›
        </button>
      </div>
    </nav>
  );
}
