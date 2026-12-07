import React from "react";
import { SITE_CONFIG } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-stone-border bg-paper-subtle/50">
      <div className="mx-auto max-w-4xl px-6 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-base text-ink">
              {SITE_CONFIG.name}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-muted">
              {SITE_CONFIG.targetProgram}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-ink-secondary">
            <a
              href={SITE_CONFIG.substackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-plum"
            >
              <span>Breadcrumbs (Substack)</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <span className="text-stone-border">·</span>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-plum"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <span className="text-stone-border">·</span>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="transition-colors hover:text-plum"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
