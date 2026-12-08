import React from "react";
import Link from "next/link";
import { ESSAYS, SITE_CONFIG } from "@/data/portfolio";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function WritingPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-6 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-plum"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to portfolio</span>
      </Link>

      <h1 className="font-serif text-3xl text-ink">Writing — Breadcrumbs</h1>
      <p className="text-sm text-ink-secondary">
        Selected essays from{" "}
        <a
          href={SITE_CONFIG.substackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-plum underline underline-offset-4"
        >
          {SITE_CONFIG.substackUrl}
        </a>
      </p>
      <ul className="space-y-4 border-t border-stone-border pt-6">
        {ESSAYS.map((essay) => (
          <li key={essay.title}>
            <a
              href={essay.publishedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-lg border border-stone-border/70 bg-paper-subtle/60 p-4 transition-colors hover:border-plum/60"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-serif text-lg text-ink group-hover:text-plum">
                  {essay.title}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-plum" />
              </div>
              <span className="mt-1 block font-sans text-xs text-ink-secondary">
                {essay.coreTheme}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
