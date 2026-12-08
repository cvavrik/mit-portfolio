import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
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
    <div className="mx-auto max-w-4xl space-y-8 px-6 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-plum"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to portfolio</span>
      </Link>

      <header className="space-y-2 border-b border-stone-border pb-6">
        <p className="font-mono text-xs uppercase tracking-wider text-plum">
          {project.tags.join(" · ")} · {project.timeline}
        </p>
        <h1 className="font-serif text-4xl text-ink">{project.title}</h1>
        {project.subtitle && (
          <p className="font-serif text-lg italic text-ink-secondary">
            {project.subtitle}
          </p>
        )}
        <p className="pt-2 text-sm text-ink-secondary">{project.thesisHook}</p>
      </header>

      <section className="space-y-3">
        <h2 className="font-mono text-xs uppercase tracking-wider text-plum">
          The Tension
        </h2>
        <p className="text-sm leading-relaxed text-ink-secondary">
          {project.theTension}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-mono text-xs uppercase tracking-wider text-plum">
          System Architecture
        </h2>
        <p className="text-sm leading-relaxed text-ink-secondary">
          {project.architectureSummary}
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-plum">
          Execution
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {project.executionSubsystems.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-stone-border bg-paper-subtle p-4"
            >
              <h3 className="font-serif text-base font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {project.outcomeLinks.length > 0 && (
        <section className="flex flex-wrap gap-3">
          {project.outcomeLinks.map((link) => {
            const href = link.url.startsWith("/")
              ? assetPath(link.url)
              : link.url;
            return (
              <a
                key={link.label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-border bg-paper-subtle px-4 py-1.5 font-mono text-xs text-ink transition-colors hover:border-plum hover:text-plum"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            );
          })}
        </section>
      )}

      <section className="rounded-lg border-l-2 border-plum bg-paper-subtle p-5">
        <h2 className="font-mono text-xs uppercase tracking-wider text-plum">
          Takeaway
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink">
          {project.limitationToMitBridge}
        </p>
      </section>
    </div>
  );
}
