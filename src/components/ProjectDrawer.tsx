"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectData } from "@/data/portfolio";
import { MediaSlot } from "@/components/MediaSlot";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { assetPath } from "@/lib/paths";
import { X, ArrowUpRight, ArrowLeft, ArrowRight, Download } from "lucide-react";

interface ProjectDrawerProps {
  project: ProjectData | null;
  onClose: () => void;
  onSelectAdjacent: (direction: "prev" | "next") => void;
}

export function ProjectDrawer({
  project,
  onClose,
  onSelectAdjacent,
}: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  const idxStr = project ? String(project.priority).padStart(2, "0") : "01";
  let figCounter = 2;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/45 backdrop-blur-xs p-0 sm:p-5 md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.99 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[94dvh] sm:h-auto sm:max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-stone-dark bg-paper shadow-[0_28px_80px_rgba(26,23,27,0.22)]"
          >
            {/* Architectural Running Folio Top Bar */}
            <div className="flex items-center justify-between border-b border-stone-border bg-paper px-5 py-3.5 sm:px-8 shrink-0">
              <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                <span className="hidden sm:inline text-plum font-semibold">
                  {idxStr} · {project.title}
                </span>
                <span className="hidden sm:inline text-stone-border">|</span>
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => onSelectAdjacent("prev")}
                    className="inline-flex items-center gap-1 hover:text-plum transition-colors"
                    title="Previous Project"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>
                  <span className="text-stone-border">/</span>
                  <button
                    onClick={() => onSelectAdjacent("next")}
                    className="inline-flex items-center gap-1 hover:text-plum transition-colors"
                    title="Next Project"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <button
                onClick={onClose}
                className="inline-flex items-center gap-2 border border-ink bg-transparent px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Scrollable Monograph Content */}
            <div className="overflow-y-auto overscroll-contain px-5 py-7 sm:px-12 sm:py-10 space-y-9">
              {/* Block 1: Index Header, 4-Column Metadata Bar & Hero Plate */}
              <header className="space-y-5">
                <div className="flex items-end gap-4 sm:gap-5">
                  <span className="font-serif text-5xl sm:text-6xl font-normal leading-[0.82] text-plum shrink-0">
                    {idxStr}
                  </span>
                  <div className="min-w-0">
                    <h1 className="font-serif text-2xl sm:text-4xl font-semibold tracking-tight text-ink leading-[1.06]">
                      {project.title}
                    </h1>
                    {project.subtitle && (
                      <p className="mt-1 font-sans italic text-sm sm:text-base text-ink-secondary">
                        {project.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                {/* 4-Column Architectural Metadata Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 border-t border-ink border-b border-stone-border py-3.5">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Role
                    </div>
                    <div className="mt-1 font-sans text-xs sm:text-[13px] text-ink leading-snug">
                      {project.role}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Timeline
                    </div>
                    <div className="mt-1 font-sans text-xs sm:text-[13px] text-ink leading-snug">
                      {project.timeline}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Modalities
                    </div>
                    <div className="mt-1 font-sans text-xs sm:text-[13px] text-ink leading-snug">
                      {project.tags.join(", ")}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Outcomes
                    </div>
                    <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 font-sans text-xs sm:text-[13px]">
                      {project.outcomeLinks.map((link) => (
                        <a
                          key={link.label}
                          href={assetPath(link.url)}
                          download={link.download ? true : undefined}
                          target={link.download ? undefined : "_blank"}
                          rel={
                            link.download ? undefined : "noopener noreferrer"
                          }
                          className="text-plum underline decoration-plum/50 underline-offset-4 hover:decoration-plum"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Framed Museum Hero Plate */}
                {project.heroAsset && (
                  <figure className="space-y-2">
                    <div className="border border-stone-dark bg-paper-elevated p-2">
                      <MediaSlot
                        asset={project.heroAsset}
                        fit={
                          project.slug === "protein-design" ||
                          project.slug === "django-vision"
                            ? "contain"
                            : "cover"
                        }
                        aspectClassName={
                          project.slug === "protein-design"
                            ? "aspect-[16/9] p-4 bg-white"
                            : project.slug === "django-vision"
                            ? "aspect-[16/10] bg-[#0D0E10]"
                            : project.slug === "genofit" ||
                              project.slug === "charlievavrik-com"
                            ? "aspect-[16/10]"
                            : "aspect-[16/9]"
                        }
                        imgClassName={
                          project.slug === "genofit"
                            ? "object-[50%_28%]"
                            : undefined
                        }
                      />
                    </div>
                    {project.heroAsset.caption && (
                      <figcaption className="font-sans italic text-xs text-ink-muted leading-relaxed">
                        <span className="not-italic font-mono text-[10px] font-semibold tracking-[0.12em] text-plum mr-2">
                          FIG. {project.priority}.1
                        </span>
                        {project.heroAsset.caption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </header>

              {/* Block 2 & 3: Asymmetric Editorial Spread (Overview + Stack | Tension + System Architecture) */}
              <section className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-9 pt-1">
                <div className="md:col-span-4 md:border-r md:border-stone-border md:pr-7 space-y-6">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-plum mb-2">
                      Overview
                    </div>
                    <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-ink">
                      {project.thesisHook}
                    </p>
                  </div>

                  <div className="border-t border-stone-border pt-4">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-plum mb-2">
                      Stack / Mediums
                    </div>
                    <p className="font-mono text-[11px] leading-relaxed text-ink-secondary">
                      {project.stack}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-8 space-y-6">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-plum mb-2">
                      The Tension
                    </div>
                    <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
                      {project.theTension}
                    </p>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-plum mb-1">
                      System Architecture
                    </div>
                    <ArchitectureDiagram nodes={project.architectureNodes} />
                    <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
                      {project.architectureSummary}
                    </p>
                  </div>
                </div>
              </section>

              {/* Block 4: Execution Architectural Grid + Optional Quantitative Table */}
              <section className="space-y-6 border-t border-stone-border pt-7">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-plum">
                  Execution
                </div>

                <div
                  className={
                    project.executionSubsystems.length === 3
                      ? "grid grid-cols-1 md:grid-cols-3 gap-6"
                      : "grid grid-cols-1 md:grid-cols-2 gap-6"
                  }
                >
                  {project.executionSubsystems.map((item, idx) => (
                    <div
                      key={item.title}
                      className="border-t border-ink pt-3 space-y-1.5"
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-[11px] font-semibold text-plum shrink-0">
                          {project.priority}.{idx + 1}
                        </span>
                        <h3 className="font-serif text-lg font-semibold text-ink leading-snug">
                          {item.title}
                        </h3>
                      </div>
                      <p className="font-sans text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Architectural Data Table (e.g., Top 3 Lead Mimotopes) */}
                {project.metricsTable && (
                  <div className="pt-3">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-plum mb-2.5">
                      {project.metricsTable.title}
                    </div>
                    <div className="overflow-x-auto border-t border-ink border-b border-stone-border bg-paper-elevated">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-stone-dark bg-paper-parchment">
                            {project.metricsTable.headers.map((header) => (
                              <th
                                key={header}
                                className="px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink font-semibold"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-border">
                          {project.metricsTable.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={
                                    cIdx === 0
                                      ? "px-4 py-3 font-mono font-semibold text-xs text-ink whitespace-nowrap"
                                      : cIdx < 4
                                      ? "px-4 py-3 font-sans text-xs text-ink whitespace-nowrap"
                                      : "px-4 py-3 font-sans text-xs text-ink-secondary"
                                  }
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {project.metricsTable.footnote && (
                      <p className="mt-2 font-sans italic text-xs text-ink-muted">
                        {project.metricsTable.footnote}
                      </p>
                    )}
                  </div>
                )}
              </section>

              {/* Optional Feature Spotlight (e.g., Bio-Typography: The Slime Mold Font) */}
              {project.spotlight && (
                <section className="border border-stone-dark bg-paper-parchment p-5 sm:p-7 space-y-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <div>
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-plum mb-1">
                        Feature Spotlight
                      </div>
                      <h2 className="font-serif text-2xl font-semibold text-ink">
                        {project.spotlight.title}
                      </h2>
                    </div>
                    {project.spotlight.downloadLink && (
                      <a
                        href={assetPath(project.spotlight.downloadLink.url)}
                        download={
                          project.spotlight.downloadLink.download
                            ? true
                            : undefined
                        }
                        className="inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-paper transition-colors hover:bg-plum hover:border-plum"
                      >
                        <span>{project.spotlight.downloadLink.label}</span>
                        <Download className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
                    {project.spotlight.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                    {project.spotlight.media.map((item, idx) => {
                      const figNum = figCounter++;
                      return (
                        <figure
                          key={item.filename}
                          className={
                            idx === 0
                              ? "sm:col-span-5 space-y-2"
                              : "sm:col-span-7 space-y-2"
                          }
                        >
                          <div className="border border-stone-dark bg-white p-1.5">
                            <MediaSlot
                              asset={item}
                              fit="contain"
                              aspectClassName={
                                idx === 0
                                  ? "aspect-[7/8] bg-white p-2"
                                  : "aspect-[16/10] bg-white"
                              }
                            />
                          </div>
                          {item.caption && (
                            <figcaption className="font-sans italic text-xs text-ink-muted leading-relaxed">
                              <span className="not-italic font-mono text-[10px] font-semibold tracking-[0.12em] text-plum mr-1.5">
                                FIG. {project.priority}.{figNum}
                              </span>
                              {item.caption}
                            </figcaption>
                          )}
                        </figure>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Block 5: Visual Documentation Plates */}
              {project.processReceipts.length > 0 && (
                <section className="space-y-4 border-t border-stone-border pt-7">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-plum">
                    Visual Documentation
                  </div>
                  <div
                    className={
                      project.processReceipts.length === 1
                        ? "grid grid-cols-1 gap-6"
                        : "grid grid-cols-1 sm:grid-cols-2 gap-6"
                    }
                  >
                    {project.processReceipts.map((receipt, idx) => {
                      const figNum = figCounter++;
                      const isPoster = receipt.filename.includes("poster");
                      const isProteinFig =
                        receipt.filename.startsWith("thesis_");
                      const isDjangoShot =
                        receipt.filename.startsWith("django_");
                      const isPortraitPhoto =
                        receipt.filename.includes("rig") ||
                        receipt.filename.includes("plates") ||
                        receipt.filename.includes("iterations") ||
                        receipt.filename.includes("raw_growth");
                      const isCenteredDjangoCloseUp =
                        isDjangoShot &&
                        idx === project.processReceipts.length - 1;

                      return (
                        <figure
                          key={receipt.filename}
                          className={
                            isPoster || isProteinFig || isCenteredDjangoCloseUp
                              ? "sm:col-span-2 space-y-2"
                              : "space-y-2"
                          }
                        >
                          <div className="border border-stone-dark bg-white p-1.5">
                            <MediaSlot
                              asset={receipt}
                              fit={
                                isPoster || isProteinFig || isDjangoShot
                                  ? "contain"
                                  : "cover"
                              }
                              aspectClassName={
                                isPoster
                                  ? "aspect-[612/792] max-w-[480px] mx-auto bg-ink"
                                  : isProteinFig
                                  ? "aspect-[2.15/1] bg-white p-4"
                                  : isDjangoShot
                                  ? isCenteredDjangoCloseUp
                                    ? "aspect-[1206/836] max-w-[620px] mx-auto bg-[#141210]"
                                    : "aspect-[1600/1088] bg-[#141210]"
                                  : isPortraitPhoto
                                  ? "aspect-[3/4]"
                                  : "aspect-[4/3]"
                              }
                            />
                          </div>
                          {receipt.caption && (
                            <figcaption
                              className={
                                isPoster || isCenteredDjangoCloseUp
                                  ? "font-sans italic text-xs text-ink-muted leading-relaxed text-center max-w-lg mx-auto"
                                  : "font-sans italic text-xs text-ink-muted leading-relaxed"
                              }
                            >
                              <span className="not-italic font-mono text-[10px] font-semibold tracking-[0.12em] text-plum mr-1.5">
                                FIG. {project.priority}.{figNum}
                              </span>
                              {receipt.caption}
                            </figcaption>
                          )}
                        </figure>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Block 6 & 7: Takeaway Callout + Outcome Links */}
              <section className="space-y-5 pt-2 pb-4">
                <div className="border-l-2 border-plum bg-paper-subtle px-5 py-4 sm:px-6 sm:py-5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-plum mb-1.5">
                    Takeaway
                  </div>
                  <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-ink">
                    {project.limitationToMitBridge}
                  </p>
                </div>

                {project.outcomeLinks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {project.outcomeLinks.map((link) => (
                      <a
                        key={link.label}
                        href={assetPath(link.url)}
                        download={link.download ? true : undefined}
                        target={link.download ? undefined : "_blank"}
                        rel={link.download ? undefined : "noopener noreferrer"}
                        className="inline-flex items-center gap-2 border border-ink bg-transparent px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink transition-colors hover:bg-ink hover:text-paper"
                      >
                        <span>{link.label}</span>
                        {link.download ? (
                          <Download className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
