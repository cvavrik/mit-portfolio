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
      label: string;
      project: ProjectData;
    }
  | { id: "writing"; type: "writing"; label: string }
  | { id: "about"; type: "about"; label: string };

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
      label: project.title,
      project,
    }));

    // When viewing "All", include Writing and About at the end of the carousel;
    // when filtering by a specific modality, show ONLY the relevant projects.
    if (activeTag === "All") {
      return [
        ...projectSheets,
        { id: "writing", type: "writing", label: "Writing" },
        { id: "about", type: "about", label: "About" },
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

  // Recalculate track bounds whenever the filtered sheet list changes & snap cleanly to first matching sheet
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

  // Pure 60fps rAF loop — desktop horizontal engine only (mobile uses native vertical scrolling!)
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

        // 1. Move horizontal track (GPU composite only)
        trackRef.current.style.transform = `translate3d(${-x}px, 0, 0)`;

        // 2. Dramatic Hero Cover -> Carousel transition (GPU transform + opacity, no expensive blur filter)
        const hProg = Math.max(0, Math.min(1, x / Math.max(1, firstCarX)));
        if (heroSectionRef.current) {
          heroSectionRef.current.style.opacity = String(
            Math.max(0.08, 1 - hProg * 1.15)
          );
          heroSectionRef.current.style.transform = `scale(${
            1 - hProg * 0.08
          }) translate3d(${hProg * 72}px, 0, 0)`;
        }

        if (firstSheetCardRef.current) {
          firstSheetCardRef.current.style.transform = `scale(${
            0.92 + hProg * 0.08
          }) translate3d(0, ${(1 - hProg) * 28}px, 0)`;
          firstSheetCardRef.current.style.opacity = String(0.45 + hProg * 0.55);
        }

        // 3. Only trigger React state when crossing the inCarousel threshold
        const nowInCarousel = hProg > 0.42;
        if (nowInCarousel !== inCarouselRef.current) {
          inCarouselRef.current = nowInCarousel;
          setInCarousel(nowInCarousel);
        }

        // 4. Update Oat-Flake Scrubber + 8-bit Slime Mold imperatively (0 React re-renders)
        const carRange = Math.max(1, max - firstCarX);
        const carNorm =
          max <= firstCarX + 2
            ? 0.5
            : Math.max(0, Math.min(1, (x - firstCarX) / carRange));
        scrubberRef.current?.updateScroll(carNorm, x);

        // 5. Only trigger React state when activeIndex actually changes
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
        className="relative w-full min-h-screen md:h-screen md:overflow-hidden bg-paper select-none flex flex-col justify-between"
      >
        {/* Desktop Top Slime-Mold Oat-Flake HUD — reveals as you glide into the Carousel */}
        <header
          className={clsx(
            "hidden md:flex fixed top-0 left-0 right-0 z-30 flex-col items-center pt-5 pb-2 px-4 transition-all duration-400 ease-organic pointer-events-none",
            inCarousel
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-4"
          )}
        >
          <div
            className={clsx(
              "flex flex-col items-center gap-2",
              inCarousel ? "pointer-events-auto" : "pointer-events-none"
            )}
          >
            <div className="flex items-end gap-5">
              <button
                onClick={() => scrollToStop(0)}
                className="pb-1 font-serif text-sm text-ink-muted hover:text-ink transition-colors"
                title="Back to Home"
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
            </div>

            {/* Modality Filter Links — filters to ONLY relevant projects */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-serif">
              {SITE_CONFIG.modalityTags.map((tag) => {
                const isSelected = activeTag === tag;
                return (
                  <button
                    key={tag}
                    onClick={() => handleSelectTag(tag)}
                    className={clsx(
                      "transition-colors duration-150",
                      isSelected
                        ? "text-plum font-semibold underline decoration-plum underline-offset-4"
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

        {/* Continuous Horizontal Track on Desktop; Clean Vertical Flow on Mobile */}
        <div className="relative flex-1 flex items-center md:overflow-visible">
          <div
            ref={trackRef}
            className="flex flex-col md:flex-row items-center will-change-transform w-full md:w-auto pb-12 md:pb-0"
          >
            {/* STOP 0: FULL-SCREEN EDITORIAL HOME PAGE */}
            <section
              ref={heroSectionRef}
              data-stop="0"
              className="relative shrink-0 w-full md:w-screen min-h-[82vh] md:h-screen flex flex-col justify-between px-6 py-8 sm:px-14 sm:py-12 md:px-24 md:py-16 origin-right will-change-transform overflow-hidden"
            >
              {/* Blended Exhibition Background Photo (IMG_0174.JPG) — fades cleanly to transparent before touching top, bottom, or left text */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden md:block absolute top-24 bottom-32 left-[42%] right-0 z-0 overflow-hidden"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 28%, black 58%, black 100%)",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 28%, black 58%, black 100%)",
                }}
              >
                <img
                  src={assetPath("/assets/physarum_gallery.jpg")}
                  alt=""
                  className="h-full w-full object-cover object-[58%_52%] scale-[1.2]"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
                  }}
                />
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-y-2 text-xs sm:text-sm font-sans text-ink-secondary">
                <span>MIT Media Lab Portfolio</span>
                <nav className="flex items-center gap-4 sm:gap-6">
                  <button
                    onClick={() => {
                      setActiveTag("All");
                      scrollToStop(1);
                    }}
                    className="hover:text-ink transition-colors"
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
                    className="hover:text-ink transition-colors"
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
                    className="hover:text-ink transition-colors"
                  >
                    About
                  </button>
                  <a
                    href={assetPath(SITE_CONFIG.cvPdfPath)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-plum transition-colors"
                  >
                    CV ↗
                  </a>
                </nav>
              </div>

              <div className="relative z-10 my-auto max-w-4xl py-8 md:py-12">
                <h1 className="font-serif text-5xl sm:text-7xl md:text-[6.5rem] font-normal tracking-tight text-ink leading-[1.02] md:leading-[0.98]">
                  {SITE_CONFIG.name}
                </h1>
                <p className="mt-5 md:mt-8 max-w-2xl font-sans text-lg sm:text-2xl md:text-[1.65rem] leading-[1.5] text-ink-secondary">
                  {SITE_CONFIG.researchStatement}
                </p>

                {/* Mobile Hero Exhibition Photo Banner (crisp & unclipped on small screens) */}
                <div className="mt-6 md:hidden overflow-hidden rounded-xl border border-stone-border">
                  <img
                    src={assetPath("/assets/physarum_gallery.jpg")}
                    alt="PHYSARUM AND ME AND YOU exhibition projection"
                    className="w-full aspect-[16/10] object-cover object-[58%_50%]"
                  />
                </div>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-stone-border pt-5 md:pt-6">
                <p className="hidden md:block font-mono text-[11px] text-ink-muted/80">
                  Scroll or press → to enter portfolio
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    scrollToStop(1);
                  }}
                  aria-label="Enter portfolio carousel"
                  className="group inline-flex items-center gap-3 sm:gap-4 self-start sm:self-auto"
                >
                  <span className="font-serif text-base sm:text-lg text-ink group-hover:text-plum transition-colors">
                    Selected Work
                  </span>
                  <span className="flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-plum text-paper-elevated transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
                    <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2]" />
                  </span>
                </button>
              </div>
            </section>

            {/* Mobile Sticky Modality Filter Strip */}
            <div className="md:hidden sticky top-0 z-30 w-full border-y border-stone-border bg-paper/95 backdrop-blur-sm px-4 py-2.5 overflow-x-auto">
              <div className="flex items-center gap-4 text-xs font-serif whitespace-nowrap">
                {SITE_CONFIG.modalityTags.map((tag) => {
                  const isSelected = activeTag === tag;
                  return (
                    <button
                      key={tag}
                      onClick={() => handleSelectTag(tag)}
                      className={clsx(
                        "py-0.5 transition-colors duration-150",
                        isSelected
                          ? "text-plum font-semibold underline decoration-plum underline-offset-4"
                          : "text-ink-muted"
                      )}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STOPS 1..N: FILTERED HORIZONTAL CAROUSEL SHEETS */}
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
                    "relative shrink-0 w-full md:w-[920px] md:h-[560px] px-4 pt-6 pb-2 md:p-0 md:mr-5",
                    idx === 0 && "md:ml-16",
                    idx === carouselSheets.length - 1 &&
                      "md:mr-[calc(50vw-460px)]"
                  )}
                >
                  <div className="mb-2 md:mb-0 md:absolute md:-top-7 md:left-0 flex items-center justify-between w-full">
                    <span
                      className={clsx(
                        "font-serif text-sm transition-colors duration-200",
                        isActive ? "text-ink font-medium" : "text-ink-muted"
                      )}
                    >
                      {sheet.label}
                    </span>
                    {sheet.type === "project" && (
                      <span className="font-sans italic text-xs text-ink-muted">
                        {sheet.project.tags.join(", ")}
                      </span>
                    )}
                  </div>

                  <div
                    ref={idx === 0 ? firstSheetCardRef : undefined}
                    className={clsx(
                      "group relative w-full h-full rounded-xl bg-paper-elevated border border-stone-border overflow-hidden transition-shadow duration-300 will-change-transform",
                      isActive
                        ? "shadow-[0_24px_60px_rgba(26,23,27,0.08)]"
                        : "shadow-[0_6px_20px_rgba(26,23,27,0.03)]"
                    )}
                  >
                    {sheet.type === "project" && (
                      <ProjectPictureSheet
                        project={sheet.project}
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
 * PICTURE-CENTRIC PROJECT SHEETS
 * ========================================================================== */
function ProjectPictureSheet({
  project,
  onOpen,
}: {
  project: ProjectData;
  onOpen: () => void;
}) {
  const isDiagram = project.slug === "protein-design";

  return (
    <div
      onClick={onOpen}
      className="relative h-full w-full cursor-pointer flex flex-col bg-paper-elevated"
    >
      <div
        className={clsx(
          "relative flex-1 w-full overflow-hidden aspect-[16/10] md:aspect-auto",
          isDiagram ? "bg-white p-4 md:p-6" : "bg-paper-subtle"
        )}
      >
        <MediaSlot
          asset={project.thumbnail}
          fit={isDiagram ? "contain" : "cover"}
          aspectClassName="h-full w-full"
          className={isDiagram ? "bg-white" : undefined}
          imgClassName={
            isDiagram
              ? "transition-transform duration-500 ease-organic group-hover:scale-[1.01]"
              : "transition-transform duration-500 ease-organic group-hover:scale-[1.02]"
          }
        />
      </div>

      <div className="flex items-center justify-between gap-4 sm:gap-6 border-t border-stone-border bg-paper-elevated px-5 py-4 sm:px-7 sm:py-5">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2.5 sm:gap-3">
            <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink truncate">
              {project.title}
            </h2>
            <span className="font-mono text-xs text-ink-muted shrink-0">
              {project.timeline.split(" ")[0]}
            </span>
          </div>
          <p className="mt-1 font-sans text-xs sm:text-sm text-ink-secondary line-clamp-2 sm:line-clamp-1">
            {project.cardHook}
          </p>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          aria-label={`Open ${project.title}`}
          className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-plum text-paper-elevated transition-transform duration-200 group-hover:scale-105"
        >
          <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2]" />
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * CLEAN WRITING SHEET (Breadcrumbs Substack)
 * ========================================================================== */
function WritingSheet() {
  return (
    <div className="h-full w-full p-6 sm:p-10 md:p-14 flex flex-col justify-between gap-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-border pb-4">
        <h2 className="font-serif text-2xl sm:text-3xl text-ink">Breadcrumbs</h2>
        <a
          href={SITE_CONFIG.substackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-sans text-xs sm:text-sm text-plum hover:underline"
        >
          <span>charlievavrik.substack.com</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <div className="my-auto divide-y divide-stone-border">
        {ESSAYS.map((essay) => (
          <a
            key={essay.title}
            href={essay.publishedUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="group/essay py-4 sm:py-5 first:pt-0 last:pb-0 flex items-center justify-between gap-4 sm:gap-6 transition-colors"
          >
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-ink group-hover/essay:text-plum transition-colors">
                {essay.title}
              </h3>
              <p className="mt-1 font-sans text-sm sm:text-base text-ink-secondary">
                {essay.coreTheme}
              </p>
            </div>
            <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-plum text-paper-elevated transition-transform duration-200 group-hover/essay:scale-105">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>
        ))}
      </div>

      <div className="font-sans italic text-xs sm:text-sm text-ink-muted">
        Essays on synthetic biology, material ecology, and mechanistic understanding.
      </div>
    </div>
  );
}

/* ============================================================================
 * CLEAN ABOUT & CONTACT SHEET
 * ========================================================================== */
function AboutSheet({
  copiedEmail,
  onCopyEmail,
}: {
  copiedEmail: boolean;
  onCopyEmail: () => void;
}) {
  return (
    <div className="h-full w-full p-6 sm:p-10 md:p-14 flex flex-col justify-between">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 my-auto items-center">
        <div className="md:col-span-5">
          <MediaSlot
            asset={ABOUT_DATA.bioPhoto}
            aspectClassName="aspect-[3/4] max-h-[340px] md:max-h-[380px] mx-auto"
            imgClassName="object-top"
            className="rounded-lg border border-stone-border"
          />
        </div>

        <div className="md:col-span-7 space-y-4 sm:space-y-5">
          <h2 className="font-serif text-2xl sm:text-3xl text-ink">About</h2>
          {ABOUT_DATA.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="font-sans text-sm sm:text-base leading-relaxed text-ink-secondary"
            >
              {paragraph}
            </p>
          ))}

          <div className="pt-2 flex flex-wrap items-center gap-6 font-serif text-base">
            <button
              onClick={onCopyEmail}
              className="inline-flex items-center gap-1.5 text-plum hover:underline"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Email</span>
                </>
              )}
            </button>

            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink hover:text-plum transition-colors"
            >
              GitHub ↗
            </a>

            <a
              href={SITE_CONFIG.substackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink hover:text-plum transition-colors"
            >
              Substack ↗
            </a>

            <a
              href={assetPath(SITE_CONFIG.cvPdfPath)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink hover:text-plum transition-colors"
            >
              CV (PDF) ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
