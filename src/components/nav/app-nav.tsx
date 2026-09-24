"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Generator" },
  { href: "/proposals", label: "Proposals" },
  { href: "/profile", label: "Profile" },
] as const;

export function AppNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle bg-surface">
      <div className="mx-auto flex h-14 w-full max-w-(--app-page-max) items-center gap-4 px-(--ds-layout-gutter-small) sm:px-(--ds-layout-gutter)">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 rounded-ds-sm ds-focus"
        >
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-ds-md bg-primary type-label font-bold tracking-tight text-primary-foreground"
          >
            PG
          </span>
          <span className="type-small hidden font-semibold tracking-tight sm:inline">
            Proposal Generator
          </span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1 sm:ml-2">
          {LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "type-label inline-flex items-center rounded-ds-sm px-3 py-2 ds-transition ds-focus pointer-coarse:min-h-(--ds-touch-target)",
                  isActive
                    ? "bg-primary-subtle font-semibold text-primary"
                    : "font-medium text-muted-foreground hover:bg-background hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
