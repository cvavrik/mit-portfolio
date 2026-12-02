import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/portfolio";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPlaceholder({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-plum"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to all systems</span>
      </Link>

      <div className="rounded-xl border border-stone-border bg-paper-subtle p-6">
        <span className="font-mono text-xs uppercase tracking-wider text-plum">
          Step 3 Scaffolding Slot · {project.route}
        </span>
        <h1 className="mt-2 font-serif text-3xl text-ink">{project.title}</h1>
        <p className="mt-2 text-sm text-ink-secondary">{project.thesisHook}</p>
        <p className="mt-4 font-mono text-xs text-ink-muted">
          Full 7-block project template + custom inline SVG architecture diagram queued for Step 3.
        </p>
      </div>
    </div>
  );
}
