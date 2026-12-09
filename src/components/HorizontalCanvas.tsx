"use client";

import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import {
  SITE_CONFIG,
  PROJECTS,
  ESSAYS,
  ABOUT_DATA,
  ModalityTag,
  ProjectData,
} from "@/data/portfolio";
import { MediaSlot } from "@/components/MediaSlot";
import { ProjectDrawer } from "@/components/ProjectDrawer";
import {
  OatFlakeScrubber,
  OatScrubberHandle,
} from "@/components/OatFlakeScrubber";
import { assetPath } from "@/lib/paths";
import { ArrowRight, ArrowUpRight, Copy, Check } from "lucide-react";
import clsx from "clsx";

type SheetDescriptor =
  | {
      id: string;
      type: "project";
      indexLabel: string;
      label: string;
      project: ProjectData;
    }
  | { id: "writing"; type: "writing"; indexLabel: string; label: string }
  | { id: "about"; type: "about"; indexLabel: string; label: string };

export function HorizontalCanvas() {
  const [activeTag, setActiveTag] = useState<ModalityTag>("All");
  const [activeIndex, setActiveIndex] = useState<number>(0); // 0 = Hero Cover, 1..N = Carousel Sheets
  const [inCarousel, setInCarousel] = useState<boolean>(false);
  const [expandedProject, setExpandedProject] = useState<ProjectData | null>(
    null
  );
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  // Refs for zero-re-render 60fps scroll physics
  const targetXRef = useRef<number>(0);
  const currentXRef = useRef<number>(0);
  const maxScrollRef = useRef<number>(1);
  const firstCarouselXRef = useRef<number>(960);
  const activeIndexRef = useRef<number>(0);
  const inCarouselRef = useRef<boolean>(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const firstSheetCardRef = useRef<HTMLDivElement | null>(null);
  const scrubberRef = useRef<OatScrubberHandle | null>(null);
  const rafRef = useRef<number | null>(null);

  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartTargetRef = useRef<number>(0);
  const hasDraggedRef = useRef<boolean>(false);

  // Truly filter projects when a Modality tag is selected
  const carouselSheets: SheetDescriptor[] = useMemo(() => {
    const visibleProjects =
      activeTag === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.tags.includes(activeTag));

    const projectSheets: SheetDescriptor[] = visibleProjects.map((project) => ({
      id: project.slug,
      type: "project" as const,
      indexLabel: String(project.priority).padStart(2, "0"),
      label: project.title,
      project,
    }));

    if (activeTag === "All") {
      return [
        ...projectSheets,
        {
          id: "writing",
          type: "writing",
          indexLabel: "06",
          label: "Writing — Breadcrumbs",
        },
        { id: "about", type: "about", indexLabel: "07", label: "About" },
      ];
    }

    return projectSheets;
  }, [activeTag]);

  const totalStops = carouselSheets.length + 1;

  const getStopX = useCallback((stopIndex: number) => {
    if (stopIndex <= 0 || !trackRef.current || !viewportRef.current) return 0;
    const vw = viewportRef.current.clientWidth;
    const items = trackRef.current.querySelectorAll<HTMLElement>("[data-stop]");
    const child = items[stopIndex];
    if (!child) return 0;
    const centeredX = child.offsetLeft - (vw - child.offsetWidth) / 2;
    return Math.max(0, Math.min(centeredX, maxScrollRef.current));
  }, []);

  const updateBounds = useCallback(() => {
    if (!trackRef.current || !viewportRef.current) return;
    const vw = viewportRef.current.clientWidth;
    const items = trackRef.current.querySelectorAll<HTMLElement>("[data-stop]");
    const lastChild = items[items.length - 1];
    const firstCarouselChild = items[1];

    if (lastChild) {
      const maxX = Math.max(
        1,
        lastChild.offsetLeft - (vw - lastChild.offsetWidth) / 2
      );
      maxScrollRef.current = maxX;
    }

    if (firstCarouselChild) {
      firstCarouselXRef.current = Math.max(
        1,
        firstCarouselChild.offsetLeft -
          (vw - firstCarouselChild.offsetWidth) / 2
      );
    }

    targetXRef.current = Math.max(
      0,
      Math.min(targetXRef.current, maxScrollRef.current)
    );
    currentXRef.current = Math.max(
      0,
      Math.min(currentXRef.current, maxScrollRef.current)
    );
  }, []);

  const scrollToStop = useCallback(
    (stopIndex: number) => {
      const clamped = Math.max(0, Math.min(stopIndex, totalStops - 1));
      if (typeof window !== "undefined" && window.innerWidth < 768) {
        const items =
          trackRef.current?.querySelectorAll<HTMLElement>("[data-stop]");
        const el = items?.[clamped];
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      targetXRef.current = getStopX(clamped);
    },
    [getStopX, totalStops]
  );

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      updateBounds();
      if (inCarouselRef.current) {
        const firstX = getStopX(1);
        targetXRef.current = firstX;
      }
    });
    return () => cancelAnimationFrame(id);
  }, [carouselSheets.length, activeTag, updateBounds, getStopX]);

  const handleSelectTag = (tag: ModalityTag) => {
    setActiveTag(tag);
  };

  // Pure 60fps rAF loop — desktop horizontal engine only
  useEffect(() => {
    const resetMobileInlineStyles = () => {
      if (trackRef.current) {
        trackRef.current.style.transform = "";
      }
      if (heroSectionRef.current) {
        heroSectionRef.current.style.opacity = "";
        heroSectionRef.current.style.transform = "";
      }
      if (firstSheetCardRef.current) {
        firstSheetCardRef.current.style.opacity = "";
        firstSheetCardRef.current.style.transform = "";
      }
    };

    const handleResize = () => {
      if (window.innerWidth < 768) {
        resetMobileInlineStyles();
      } else {
        updateBounds();
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const tick = () => {
      if (window.innerWidth < 768) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const diff = targetXRef.current - currentXRef.current;
      if (Math.abs(diff) > 0.1) {
        currentXRef.current += diff * 0.12;
      } else {
        currentXRef.current = targetXRef.current;
      }

      if (trackRef.current && viewportRef.current) {
        const x = currentXRef.current;
        const max = maxScrollRef.current;
        const firstCarX = firstCarouselXRef.current;

        trackRef.current.style.transform = `translate3d(${-x}px, 0, 0)`;

        const hProg = Math.max(0, Math.min(1, x / Math.max(1, firstCarX)));
        if (heroSectionRef.current) {
          heroSectionRef.current.style.opacity = String(
            Math.max(0.08, 1 - hProg * 1.15)
          );
          heroSectionRef.current.style.transform = `scale(${
            1 - hProg * 0.06
          }) translate3d(${hProg * 64}px, 0, 0)`;
        }

        if (firstSheetCardRef.current) {
          firstSheetCardRef.current.style.transform = `scale(${
            0.94 + hProg * 0.06
          }) translate3d(0, ${(1 - hProg) * 24}px, 0)`;
          firstSheetCardRef.current.style.opacity = String(0.45 + hProg * 0.55);
        }

        const nowInCarousel = hProg > 0.42;
        if (nowInCarousel !== inCarouselRef.current) {
          inCarouselRef.current = nowInCarousel;
          setInCarousel(nowInCarousel);
        }

        const carRange = Math.max(1, max - firstCarX);
        const carNorm =
          max <= firstCarX + 2
            ? 0.5
            : Math.max(0, Math.min(1, (x - firstCarX) / carRange));
        scrubberRef.current?.updateScroll(carNorm, x);

        const vw = viewportRef.current.clientWidth;
        const items =
          trackRef.current.querySelectorAll<HTMLElement>("[data-stop]");
        let closestIdx = 0;
        let minDistance = Math.abs(0 - x);
        for (let i = 1; i < items.length; i++) {
          const el = items[i];
          const stopX = el.offsetLeft - (vw - el.offsetWidth) / 2;
          const dist = Math.abs(stopX - x);
          if (dist < minDistance) {
            minDistance = dist;
            closestIdx = i;
          }
        }
        if (closestIdx !== activeIndexRef.current) {
          activeIndexRef.current = closestIdx;
          setActiveIndex(closestIdx);
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateBounds]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (expandedProject) return;
      if (window.innerWidth < 768) return;
      e.preventDefault();
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      targetXRef.current = Math.max(
        0,
        Math.min(maxScrollRef.current, targetXRef.current + delta * 1.1)
      );
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [expandedProject]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (expandedProject) return;
      if (window.innerWidth < 768) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollToStop(Math.min(totalStops - 1, activeIndexRef.current + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToStop(Math.max(0, activeIndexRef.current - 1));
      } else if (e.key === "Enter" && activeIndexRef.current >= 1) {
        const currentSheet = carouselSheets[activeIndexRef.current - 1];
        if (currentSheet?.type === "project") {
          setExpandedProject(currentSheet.project);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [carouselSheets, expandedProject, scrollToStop, totalStops]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (expandedProject || window.innerWidth < 768) return;
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartTargetRef.current = targetXRef.current;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      hasDraggedRef.current = true;
    }
    targetXRef.current = Math.max(
      0,
      Math.min(maxScrollRef.current, dragStartTargetRef.current - dx * 1.25)
    );
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleSelectAdjacentProject = (direction: "prev" | "next") => {
    if (!expandedProject) return;
    const projectSheets = carouselSheets.filter(
      (s): s is Extract<SheetDescriptor, { type: "project" }> =>
        s.type === "project"
    );
    const currentIdx = projectSheets.findIndex(
      (s) => s.project.slug === expandedProject.slug
    );
    if (currentIdx === -1) return;
    const nextIdx =
      direction === "next"
        ? (currentIdx + 1) % projectSheets.length
        : (currentIdx - 1 + projectSheets.length) % projectSheets.length;
    setExpandedProject(projectSheets[nextIdx].project);
    scrollToStop(nextIdx + 1);
  };

  return (
    <>
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative w-full min-h-screen overflow-x-hidden md:h-screen md:overflow-hidden bg-paper select-none flex flex-col justify-between"
      >
        {/* Desktop Top Architectural HUD + 8-Bit Slime Mold Oat-Flake Scrubber */}
        <header
          className={clsx(
            "hidden md:flex fixed top-0 left-0 right-0 z-30 flex-col items-center pt-4 pb-2.5 px-6 bg-paper/95 border-b border-stone-border transition-all duration-400 ease-organic pointer-events-none",
            inCarousel
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-4"
          )}
        >
          <div
            className={clsx(
              "flex flex-col items-center gap-2 w-full max-w-5xl",
              inCarousel ? "pointer-events-auto" : "pointer-events-none"
            )}
          >
            <div className="flex items-end justify-center gap-6 w-full">
              <button
                onClick={() => scrollToStop(0)}
                className="pb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted hover:text-ink transition-colors"
                title="Back to Cover"
              >
                ← {SITE_CONFIG.name}
              </button>

              <OatFlakeScrubber
                ref={scrubberRef}
                onScrub={(clickRatio) => {
                  const carRange = Math.max(
                    1,
                    maxScrollRef.current - firstCarouselXRef.current
                  );
                  targetXRef.current =
                    firstCarouselXRef.current + clickRatio * carRange;
                }}
              />

              <a
                href={assetPath(SITE_CONFIG.cvPdfPath)}
                target="_blank"
                rel="noopener noreferrer"
                className="pb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted hover:text-plum transition-colors"
              >
                CV ↗
              </a>
            </div>

            {/* Architectural Modality Filter Bar */}
            <div className="flex flex-wrap items-center justify-center gap-5 font-mono text-[10.5px] uppercase tracking-[0.13em]">
              {SITE_CONFIG.modalityTags.map((tag) => {
                const isSelected = activeTag === tag;
                return (
                  <button
                    key={tag}
                    onClick={() => handleSelectTag(tag)}
                    className={clsx(
                      "transition-colors duration-150 pb-0.5",
                      isSelected
                        ? "text-plum font-semibold border-b border-plum"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Continuous Horizontal Track on Desktop; Vertical Monograph Flow on Mobile */}
        <div className="relative flex-1 flex items-center w-full min-w-0 md:overflow-visible">
          <div
            ref={trackRef}
            className="flex flex-col md:flex-row items-center will-change-transform w-full min-w-0 md:w-auto pb-12 md:pb-0"
          >
            {/* STOP 0: ARCHITECTURAL MONOGRAPH COVER */}
            <section
              ref={heroSectionRef}
              data-stop="0"
              className="relative shrink-0 w-full md:w-screen min-h-[86vh] md:h-screen flex flex-col justify-between px-5 py-6 sm:px-12 sm:py-10 md:px-16 lg:px-20 md:py-10 origin-right will-change-transform overflow-hidden"
            >
              {/* Top Masthead Strip (matches PDF Page 01) */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t-2 border-ink border-b border-stone-border py-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-ink-secondary">
                <span>Portfolio · Selected Works</span>
                <nav className="flex items-center gap-3.5 sm:gap-7">
                  <button
                    onClick={() => {
                      setActiveTag("All");
                      scrollToStop(1);
                    }}
                    className="hover:text-plum transition-colors"
                  >
                    Work
                  </button>
                  <button
                    onClick={() => {
                      setActiveTag("All");
                      requestAnimationFrame(() =>
                        scrollToStop(PROJECTS.length + 1)
                      );
                    }}
                    className="hover:text-plum transition-colors"
                  >
                    Writing
                  </button>
                  <button
                    onClick={() => {
                      setActiveTag("All");
                      requestAnimationFrame(() =>
                        scrollToStop(PROJECTS.length + 2)
                      );
                    }}
                    className="hover:text-plum transition-colors"
                  >
                    About
                  </button>
                  <a
                    href={assetPath(SITE_CONFIG.cvPdfPath)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-plum hover:underline underline-offset-4"
                  >
                    CV ↗
                  </a>
                </nav>
              </div>

              {/* Asymmetric Cover Spread: Left Title & Statement | Right Framed Gallery Plate */}
              <div className="relative z-10 my-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center py-8 md:py-6">
                <div className="md:col-span-6 space-y-5">
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-plum font-semibold">
                    {SITE_CONFIG.targetProgram}
                  </div>
                  <h1 className="font-serif text-5xl sm:text-6xl lg:text-[5.25rem] font-medium tracking-tight text-ink leading-[0.98]">
                    {SITE_CONFIG.name}
                  </h1>
                  <div className="h-[2px] w-14 bg-plum" />
                  <p className="max-w-xl font-sans italic text-base sm:text-xl leading-[1.6] text-ink-secondary">
                    {SITE_CONFIG.researchStatement}
                  </p>

                  {/* Compact Table of Contents Jump Strip */}
                  <div className="hidden lg:block pt-3 border-t border-stone-border">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-2.5">
                      Index — Selected Works
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {PROJECTS.map((proj, i) => (
                        <button
                          key={proj.slug}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveTag("All");
                            requestAnimationFrame(() => scrollToStop(i + 1));
                          }}
                          className="group flex items-baseline justify-between gap-3 text-left py-0.5 border-b border-stone-border/60 hover:border-plum transition-colors"
                        >
                          <span className="flex items-baseline gap-2.5 min-w-0">
                            <span className="font-mono text-[11px] font-semibold text-plum">
                              0{proj.priority}
                            </span>
                            <span className="font-serif text-sm font-medium text-ink group-hover:text-plum truncate transition-colors">
                              {proj.title}
                            </span>
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted shrink-0">
                            {proj.tags.join(" · ")}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Framed Exhibition Plate (FIG. 00) */}
                <div className="md:col-span-6">
                  <figure>
                    <div className="border border-stone-dark bg-paper-elevated p-2 sm:p-2.5 shadow-[0_14px_40px_rgba(26,23,27,0.06)]">
                      <img
                        src={assetPath("/assets/physarum_gallery.jpg")}
                        alt="Installation view from PHYSARUM AND ME AND YOU exhibit, projecting nine days of Physarum growth across Paul Cézanne's Mont Sainte-Victoire."
                        className="w-full aspect-[16/10] object-cover object-[58%_50%]"
                      />
                    </div>
                    <figcaption className="mt-2 font-mono text-[10px] tracking-[0.08em] text-ink-muted leading-relaxed">
                      <span className="text-plum font-semibold mr-2">
                        FIG. 00
                      </span>
                      Installation view from PHYSARUM AND ME AND YOU exhibit,
                      projecting nine days of Physarum growth across Paul
                      Cézanne&apos;s Mont Sainte-Victoire.
                    </figcaption>
                  </figure>
                </div>
              </div>

              {/* Bottom Colophon Strip */}
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-ink pt-4">
                <p className="hidden md:block font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Scroll or press → to enter portfolio
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    scrollToStop(1);
                  }}
                  aria-label="Enter portfolio carousel"
                  className="group inline-flex items-center gap-3 border border-ink bg-ink px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-plum hover:border-plum self-start sm:self-auto"
                >
                  <span>Selected Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </section>

            {/* Mobile Sticky Modality Filter Strip */}
            <div className="md:hidden sticky top-0 z-30 w-full border-y border-stone-border bg-paper/95 backdrop-blur-sm px-4 py-2.5 overflow-x-auto">
              <div className="flex items-center gap-4 font-mono text-[10.5px] uppercase tracking-[0.12em] whitespace-nowrap">
                {SITE_CONFIG.modalityTags.map((tag) => {
                  const isSelected = activeTag === tag;
                  return (
                    <button
                      key={tag}
                      onClick={() => handleSelectTag(tag)}
                      className={clsx(
                        "py-0.5 transition-colors duration-150",
                        isSelected
                          ? "text-plum font-semibold border-b border-plum"
                          : "text-ink-muted"
                      )}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STOPS 1..N: FILTERED ARCHITECTURAL GALLERY PLATES */}
            {carouselSheets.map((sheet, idx) => {
              const stopIndex = idx + 1;
              const isActive = stopIndex === activeIndex;

              return (
                <div
                  key={sheet.id}
                  data-stop={stopIndex}
                  onClick={() => {
                    if (hasDraggedRef.current) return;
                    if (window.innerWidth < 768) {
                      if (sheet.type === "project") {
                        setExpandedProject(sheet.project);
                      }
                      return;
                    }
                    if (stopIndex !== activeIndexRef.current) {
                      scrollToStop(stopIndex);
                    } else if (sheet.type === "project") {
                      setExpandedProject(sheet.project);
                    }
                  }}
                  className={clsx(
                    "relative shrink-0 w-full min-w-0 md:w-[860px] lg:w-[920px] md:h-[510px] lg:h-[545px] px-4 pt-6 pb-2 md:p-0 md:mr-6 md:mt-10",
                    idx === 0 && "md:ml-16",
                    idx === carouselSheets.length - 1 &&
                      "md:mr-[calc(50vw-460px)]"
                  )}
                >
                  {/* Plate Running Header above each Sheet */}
                  <div className="mb-2 md:mb-0 md:absolute md:-top-7 md:left-0 flex items-center justify-between w-full font-mono text-[10.5px] uppercase tracking-[0.13em]">
                    <span
                      className={clsx(
                        "transition-colors duration-200",
                        isActive ? "text-ink font-semibold" : "text-ink-muted"
                      )}
                    >
                      <span className="text-plum mr-2">{sheet.indexLabel}</span>
                      {sheet.label}
                    </span>
                    {sheet.type === "project" && (
                      <span className="text-ink-muted">
                        {sheet.project.tags.join(" · ")}
                      </span>
                    )}
                  </div>

                  {/* Crisp Architectural Frame (sharp corners, white mat, hairline border) */}
                  <div
                    ref={idx === 0 ? firstSheetCardRef : undefined}
                    className={clsx(
                      "group relative w-full h-full bg-paper-elevated border border-stone-dark overflow-hidden transition-shadow duration-300 will-change-transform",
                      isActive
                        ? "shadow-[0_22px_54px_rgba(26,23,27,0.09)]"
                        : "shadow-[0_4px_16px_rgba(26,23,27,0.03)]"
                    )}
                  >
                    {sheet.type === "project" && (
                      <ProjectPictureSheet
                        project={sheet.project}
                        indexLabel={sheet.indexLabel}
                        onOpen={() => {
                          if (!hasDraggedRef.current) {
                            setExpandedProject(sheet.project);
                          }
                        }}
                      />
                    )}

                    {sheet.type === "writing" && <WritingSheet />}

                    {sheet.type === "about" && (
                      <AboutSheet
                        copiedEmail={copiedEmail}
                        onCopyEmail={() => {
                          navigator.clipboard?.writeText(SITE_CONFIG.email);
                          setCopiedEmail(true);
                          setTimeout(() => setCopiedEmail(false), 2000);
                        }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <ProjectDrawer
        project={expandedProject}
        onClose={() => setExpandedProject(null)}
        onSelectAdjacent={handleSelectAdjacentProject}
      />
    </>
  );
}

/* ============================================================================
 * ARCHITECTURAL PROJECT PLATE SHEET
 * ========================================================================== */
function ProjectPictureSheet({
  project,
  indexLabel,
  onOpen,
}: {
  project: ProjectData;
  indexLabel: string;
  onOpen: () => void;
}) {
  const isDiagram = project.slug === "protein-design";
  const isDarkUi = project.slug === "django-vision";

  return (
    <div
      onClick={onOpen}
      className="relative h-full w-full cursor-pointer flex flex-col bg-paper-elevated overflow-hidden"
    >
      {/* Matted Image / Video Plate — min-h-0 prevents intrinsic media height from pushing caption bar out */}
      <div className="relative flex-1 min-h-0 w-full p-2.5 pb-0 bg-paper-elevated flex flex-col">
        <div
          className={clsx(
            "relative flex-1 min-h-0 w-full overflow-hidden border border-stone-border aspect-[16/10] md:aspect-auto",
            isDiagram
              ? "bg-white p-4 md:p-6"
              : isDarkUi
              ? "bg-[#0D0E10]"
              : "bg-paper-subtle"
          )}
        >
          <MediaSlot
            asset={project.thumbnail}
            fit={isDiagram || isDarkUi ? "contain" : "cover"}
            aspectClassName="h-full w-full"
            className={
              isDiagram
                ? "bg-white"
                : isDarkUi
                ? "bg-[#0D0E10]"
                : undefined
            }
            imgClassName={clsx(
              "transition-transform duration-500 ease-organic group-hover:scale-[1.015]",
              project.slug === "genofit" && "object-[50%_28%]"
            )}
          />
        </div>
      </div>

      {/* Architectural Caption & Metadata Strip */}
      <div className="shrink-0 flex items-center justify-between gap-4 sm:gap-6 border-t border-ink/85 bg-paper px-5 py-3.5 sm:px-7 sm:py-4 mt-2.5">
        <div className="flex items-baseline gap-3.5 min-w-0">
          <span className="hidden sm:inline font-serif text-3xl leading-none text-plum shrink-0">
            {indexLabel}
          </span>
          <div className="min-w-0">
            <div className="flex items-baseline gap-2.5 sm:gap-3">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink truncate">
                {project.title}
              </h2>
              <span className="font-mono text-[11px] text-ink-muted shrink-0">
                {project.timeline.split(" ")[0]}
              </span>
            </div>
            <p className="mt-0.5 font-sans text-xs sm:text-sm text-ink-secondary line-clamp-2 sm:line-clamp-1">
              {project.cardHook}
            </p>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          aria-label={`Open ${project.title}`}
          className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center border border-ink bg-transparent text-ink transition-colors duration-200 group-hover:bg-ink group-hover:text-paper"
        >
          <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 stroke-[1.75]" />
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * ARCHITECTURAL WRITING SHEET (Matches PDF Page 13)
 * ========================================================================== */
function WritingSheet() {
  return (
    <div className="h-full w-full overflow-y-auto bg-paper p-5 sm:p-8 md:p-9 flex flex-col justify-between gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink pb-4">
        <div className="flex items-end gap-4">
          <span className="font-serif text-4xl sm:text-5xl leading-[0.82] text-plum">
            06
          </span>
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink leading-none">
              Writing — Breadcrumbs
            </h2>
            <p className="mt-1 font-sans italic text-xs sm:text-sm text-ink-secondary">
              Selected essays
            </p>
          </div>
        </div>
        <a
          href={SITE_CONFIG.substackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] text-plum underline decoration-plum/50 underline-offset-4 hover:decoration-plum"
        >
          <span>charlievavrik.substack.com</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="my-auto divide-y divide-stone-border">
        {ESSAYS.map((essay, idx) => (
          <a
            key={essay.title}
            href={essay.publishedUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="group/essay py-4 sm:py-5 first:pt-0 last:pb-0 flex items-center justify-between gap-4 sm:gap-6 transition-colors"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-serif italic text-xl text-plum w-7 shrink-0">
                {["I", "II", "III"][idx]}.
              </span>
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink group-hover/essay:text-plum transition-colors">
                  {essay.title}
                </h3>
                <p className="mt-1 font-sans italic text-sm sm:text-base text-ink-secondary">
                  {essay.coreTheme}
                </p>
              </div>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink text-ink transition-colors duration-200 group-hover/essay:bg-ink group-hover/essay:text-paper">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>
        ))}
      </div>

      <div className="border-t border-stone-border pt-3 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
        <span>Substack · Breadcrumbs</span>
        <span>06</span>
      </div>
    </div>
  );
}

/* ============================================================================
 * ARCHITECTURAL ABOUT & COLOPHON SHEET (Matches PDF Page 13)
 * ========================================================================== */
function AboutSheet({
  copiedEmail,
  onCopyEmail,
}: {
  copiedEmail: boolean;
  onCopyEmail: () => void;
}) {
  return (
    <div className="h-full w-full overflow-y-auto bg-paper p-5 sm:p-8 md:p-9 flex flex-col justify-between gap-4">
      <div className="flex items-end gap-4 border-b border-ink pb-3">
        <span className="font-serif text-4xl sm:text-5xl leading-[0.82] text-plum">
          07
        </span>
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink leading-none">
            About
          </h2>
          <p className="mt-1 font-sans italic text-xs sm:text-sm text-ink-secondary">
            {SITE_CONFIG.name}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 my-auto items-start">
        <figure className="md:col-span-4 space-y-2">
          <div className="border border-stone-dark bg-white p-1.5">
            <MediaSlot
              asset={ABOUT_DATA.bioPhoto}
              aspectClassName="aspect-[3/4] max-h-[250px] md:max-h-[270px] mx-auto"
              imgClassName="object-top"
            />
          </div>
          <figcaption className="font-sans italic text-[11px] text-ink-muted">
            <span className="not-italic font-mono text-[10px] font-semibold tracking-[0.1em] text-plum mr-1.5">
              FIG. 7.1
            </span>
            {ABOUT_DATA.bioPhoto.caption}
          </figcaption>
        </figure>

        <div className="md:col-span-8 space-y-3.5 min-w-0">
          {ABOUT_DATA.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="font-sans text-sm sm:text-[14.5px] leading-[1.64] text-ink"
            >
              {paragraph}
            </p>
          ))}

          <div className="pt-3.5 border-t border-ink grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
            <div>
              <div className="text-[9.5px] uppercase tracking-[0.13em] text-ink-muted mb-0.5">
                Email
              </div>
              <button
                onClick={onCopyEmail}
                className="inline-flex items-center gap-1.5 text-ink underline decoration-plum underline-offset-4 hover:text-plum"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-plum" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <span>{SITE_CONFIG.email}</span>
                    <Copy className="h-3 w-3 text-ink-muted" />
                  </>
                )}
              </button>
            </div>

            <div>
              <div className="text-[9.5px] uppercase tracking-[0.13em] text-ink-muted mb-0.5">
                GitHub
              </div>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-plum underline-offset-4 hover:text-plum"
              >
                github.com/cvavrik ↗
              </a>
            </div>

            <div>
              <div className="text-[9.5px] uppercase tracking-[0.13em] text-ink-muted mb-0.5">
                Substack
              </div>
              <a
                href={SITE_CONFIG.substackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-plum underline-offset-4 hover:text-plum"
              >
                charlievavrik.substack.com ↗
              </a>
            </div>

            <div>
              <div className="text-[9.5px] uppercase tracking-[0.13em] text-ink-muted mb-0.5">
                CV
              </div>
              <a
                href={assetPath(SITE_CONFIG.cvPdfPath)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-plum underline-offset-4 hover:text-plum"
              >
                Charlie_Vavrik_CV.pdf ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
