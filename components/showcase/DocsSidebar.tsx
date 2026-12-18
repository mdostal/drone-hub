"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "./cx";

export interface DocsSidebarItem {
  name: string;
  href: string;
}

export interface DocsSidebarSection {
  title: string;
  items: readonly DocsSidebarItem[];
}

export interface DocsSidebarProps {
  sections: readonly DocsSidebarSection[];
}

export function DocsSidebar({ sections }: DocsSidebarProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Documentation" className="w-full shrink-0 sm:w-56">
      <ul className="flex list-none gap-1 overflow-x-auto pb-2 [scrollbar-width:none] sm:flex-col sm:gap-5 sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden">
        {sections.map((section) => (
          <li key={section.title} className="shrink-0 sm:shrink">
            <p className="hidden px-3 pb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted sm:block">
              {section.title}
            </p>
            <ul className="flex list-none gap-1 sm:flex-col">
              {section.items.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.name} className="shrink-0">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cx(
                        "inline-flex min-h-[40px] w-full items-center whitespace-nowrap rounded-lg px-3 py-1.5 text-sm transition-colors",
                        active
                          ? "border-l-2 border-accent bg-accent/12 font-semibold text-accent"
                          : "font-medium text-muted hover:bg-surface hover:text-foreground",
                      )}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
}
