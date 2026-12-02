import React from "react";
import { ESSAYS, SITE_CONFIG } from "@/data/portfolio";

export default function WritingPlaceholderPage() {
  return (
    <div className="space-y-6">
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
        </a>{" "}
        (Full layout queued for Step 4).
      </p>
      <ul className="space-y-3 border-t border-stone-border pt-4">
        {ESSAYS.map((essay) => (
          <li key={essay.title} className="font-serif text-lg text-ink">
            {essay.title}{" "}
            <span className="block font-sans text-xs text-ink-secondary">
              {essay.coreTheme}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
