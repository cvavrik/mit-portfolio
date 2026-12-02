import React from "react";
import { ABOUT_DATA } from "@/data/portfolio";

export default function AboutPlaceholderPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl text-ink">About</h1>
      <div className="space-y-4 text-base leading-relaxed text-ink-secondary">
        {ABOUT_DATA.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}
