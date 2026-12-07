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

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/40 backdrop-blur-xs p-0 sm:p-6 md:p-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[94dvh] sm:h-auto sm:max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl sm:rounded-xl border border-stone-border bg-paper-elevated shadow-2xl"
          >
            {/* Top Bar — Clean Toggle Out */}
            <div className="flex items-center justify-between border-b border-stone-border bg-paper px-4 py-3.5 sm:px-6 sm:py-4 shrink-0">
              <div className="flex items-center gap-3 font-mono text-xs text-ink-muted">
                <button
                  onClick={() => onSelectAdjacent("prev")}
                  className="inline-flex items-center gap-1 hover:text-plum transition-colors"
                  title="Previous Project"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>
                <span>/</span>
                <button
                  onClick={() => onSelectAdjacent("next")}
                  className="inline-flex items-center gap-1 hover:text-plum transition-colors"
                  title="Next Project"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-plum px-3.5 py-1.5 font-mono text-xs text-paper-elevated transition-transform hover:scale-105"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Scrollable Project Content */}
            <div className="overflow-y-auto overscroll-contain px-5 py-6 sm:px-12 sm:py-10 space-y-8 sm:space-y-10">
              {/* Block 1: Title, Metadata & Hero Media */}
              <header className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
                  <span>{project.timeline}</span>
                  <span>·</span>
                  <span>{project.role}</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
                  {project.title}
                </h1>

                <p className="font-sans text-lg sm:text-xl leading-relaxed text-ink-secondary">
                  {project.thesisHook}
                </p>

                {project.heroAsset && (
                  <div className="pt-2">
                    <MediaSlot
                      asset={project.heroAsset}
                      fit={
                        project.slug === "protein-design" ? "contain" : "cover"
                      }
                      aspectClassName={
                        project.slug === "protein-design"
                          ? "aspect-[16/9] p-4 bg-white"
                          : "aspect-[16/9]"
                      }
                      className="rounded-lg border border-stone-border"
                    />
                  </div>
                )}
              </header>

              {/* Block 2: The Tension */}
              <section className="space-y-2 border-t border-stone-border pt-8">
                <h2 className="font-serif text-2xl text-ink">The Tension</h2>
                <p className="font-sans text-base leading-relaxed text-ink-secondary">
                  {project.theTension}
                </p>
              </section>

              {/* Block 3: System Architecture */}
              <section className="space-y-2 border-t border-stone-border pt-8">
                <h2 className="font-serif text-2xl text-ink">
                  System Architecture
                </h2>
                <ArchitectureDiagram nodes={project.architectureNodes} />
                <p className="font-sans text-base leading-relaxed text-ink-secondary">
                  {project.architectureSummary}
                </p>
                <p className="pt-2 font-mono text-xs text-ink-muted">
                  Stack: {project.stack}
                </p>
              </section>

              {/* Block 4: Execution & Optional Quantitative Table */}
              <section className="space-y-5 border-t border-stone-border pt-8">
                <h2 className="font-serif text-2xl text-ink">Execution</h2>
                <ul className="space-y-4">
                  {project.executionSubsystems.map((item) => (
                    <li
                      key={item.title}
                      className="font-sans text-base leading-relaxed text-ink-secondary"
                    >
                      <strong className="font-serif font-semibold text-ink">
                        {item.title}:
                      </strong>{" "}
                      {item.description}
                    </li>
                  ))}
                </ul>

                {/* Clean Metrics Table (e.g., Top 3 Lead Mimotopes) */}
                {project.metricsTable && (
                  <div className="pt-2">
                    <h3 className="font-serif text-lg font-medium text-ink mb-3">
                      {project.metricsTable.title}
                    </h3>
                    <div className="overflow-x-auto rounded-lg border border-stone-border bg-paper">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-stone-border bg-paper-subtle/80">
                            {project.metricsTable.headers.map((header) => (
                              <th
                                key={header}
                                className="px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted font-medium"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-border/70">
                          {project.metricsTable.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="bg-paper-elevated/60">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={
                                    cIdx === 0
                                      ? "px-4 py-3 font-serif font-semibold text-sm text-ink whitespace-nowrap"
                                      : cIdx < 4
                                      ? "px-4 py-3 font-mono text-xs text-ink whitespace-nowrap"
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
                      <p className="mt-2 font-mono text-[11px] text-ink-muted">
                        {project.metricsTable.footnote}
                      </p>
                    )}
                  </div>
                )}
              </section>

              {/* Optional Feature Spotlight (e.g., Bio-Typography: The Slime Mold Font) */}
              {project.spotlight && (
                <section className="space-y-5 border-t border-stone-border pt-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h2 className="font-serif text-2xl text-ink">
                      {project.spotlight.title}
                    </h2>
                    {project.spotlight.downloadLink && (
                      <a
                        href={assetPath(project.spotlight.downloadLink.url)}
                        download={
                          project.spotlight.downloadLink.download
                            ? true
                            : undefined
                        }
                        className="inline-flex items-center gap-1.5 rounded-full bg-plum px-3.5 py-1.5 font-mono text-xs text-paper-elevated hover:bg-plum-hover transition-colors"
                      >
                        <span>{project.spotlight.downloadLink.label}</span>
                        <Download className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <p className="font-sans text-base leading-relaxed text-ink-secondary">
                    {project.spotlight.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                    {project.spotlight.media.map((item, idx) => (
                      <figure
                        key={item.filename}
                        className={
                          idx === 0
                            ? "sm:col-span-5 space-y-2"
                            : "sm:col-span-7 space-y-2"
                        }
                      >
                        <MediaSlot
                          asset={item}
                          fit="contain"
                          aspectClassName={
                            idx === 0
                              ? "aspect-[7/8] bg-white p-2"
                              : "aspect-[16/10] bg-white"
                          }
                          className="rounded-lg border border-stone-border bg-white"
                        />
                        {item.caption && (
                          <figcaption className="font-sans text-xs text-ink-muted leading-relaxed">
                            {item.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </section>
              )}

              {/* Block 5: Process & Iteration Visuals (Only rendered if receipts exist) */}
              {project.processReceipts.length > 0 && (
                <section className="space-y-4 border-t border-stone-border pt-8">
                  <h2 className="font-serif text-2xl text-ink">
                    Process & Iteration
                  </h2>
                  <div
                    className={
                      project.processReceipts.length === 1
                        ? "grid grid-cols-1 gap-6"
                        : "grid grid-cols-1 sm:grid-cols-2 gap-6"
                    }
                  >
                    {project.processReceipts.map((receipt, idx) => {
                      const isPoster = receipt.filename.includes("poster");
                      const isProteinFig = receipt.filename.startsWith("thesis_");
                      const isDjangoShot = receipt.filename.startsWith("django_");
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
                          <MediaSlot
                            asset={receipt}
                            fit={
                              isPoster || isProteinFig || isDjangoShot
                                ? "contain"
                                : "cover"
                            }
                            aspectClassName={
                              isPoster
                                ? "aspect-[612/792] max-w-[520px] mx-auto bg-ink"
                                : isProteinFig
                                ? "aspect-[2.15/1] bg-white p-4"
                                : isDjangoShot
                                ? isCenteredDjangoCloseUp
                                  ? "aspect-[1206/836] max-w-[640px] mx-auto bg-[#141210]"
                                  : "aspect-[1600/1088] bg-[#141210]"
                                : isPortraitPhoto
                                ? "aspect-[3/4]"
                                : "aspect-[4/3]"
                            }
                            className="rounded-lg border border-stone-border"
                          />
                          {receipt.caption && (
                            <figcaption
                              className={
                                isPoster || isCenteredDjangoCloseUp
                                  ? "font-sans text-xs text-ink-muted leading-relaxed text-center max-w-lg mx-auto"
                                  : "font-sans text-xs text-ink-muted leading-relaxed"
                              }
                            >
                              {receipt.caption}
                            </figcaption>
                          )}
                        </figure>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Block 6 & 7: Limitation -> MIT Bridge + Outcome Links */}
              <section className="space-y-6 border-t border-stone-border pt-8 pb-4">
                <div>
                  <h2 className="font-serif text-2xl text-ink">
                    Limitation → MIT Media Lab
                  </h2>
                  <p className="mt-2 font-sans text-base leading-relaxed text-ink-secondary">
                    {project.limitationToMitBridge}
                  </p>
                </div>

                {project.outcomeLinks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {project.outcomeLinks.map((link) =>
                      link.isTodo ? (
                        <span
                          key={link.label}
                          className="rounded-full border border-stone-border bg-paper px-3.5 py-1.5 font-mono text-xs text-ink-muted"
                        >
                          {link.label}: {link.url}
                        </span>
                      ) : (
                        <a
                          key={link.label}
                          href={assetPath(link.url)}
                          download={link.download ? true : undefined}
                          target={link.download ? undefined : "_blank"}
                          rel={
                            link.download ? undefined : "noopener noreferrer"
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-plum px-4 py-1.5 font-mono text-xs text-paper-elevated hover:bg-plum-hover transition-colors"
                        >
                          <span>{link.label}</span>
                          {link.download ? (
                            <Download className="h-3.5 w-3.5" />
                          ) : (
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          )}
                        </a>
                      )
                    )}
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
