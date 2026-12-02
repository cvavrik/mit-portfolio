"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-border/80 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4 sm:px-8">
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 focus:outline-none"
        >
          <span className="font-serif text-lg font-medium tracking-tight text-ink transition-colors group-hover:text-plum">
            {SITE_CONFIG.name}
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-wider text-ink-muted sm:inline-block">
            Bio × AI × Hardware
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {SITE_CONFIG.navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/" || pathname?.startsWith("/work")
                : pathname?.startsWith(item.href);

            if (item.external) {
              return (
                <a
                  key={item.label}
                  href={assetPath(item.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 font-mono text-xs text-ink-secondary transition-all duration-200 hover:bg-paper-subtle hover:text-plum"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={clsx(
                  "rounded-md px-3 py-1.5 text-sm transition-all duration-200",
                  isActive
                    ? "bg-plum-soft font-medium text-plum"
                    : "text-ink-secondary hover:bg-paper-subtle hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
