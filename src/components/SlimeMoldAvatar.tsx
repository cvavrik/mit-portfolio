"use client";

import React, { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/paths";

interface SlimeMoldAvatarProps {
  /**
   * Optional externally controlled progress (0..1) and raw scroll offset in px.
   * When omitted, the avatar automatically listens to window.scrollY.
   */
  progress?: number;
  scrollPositionPx?: number;
  /**
   * "inline" renders just the 32x32 sprite positioned along its parent track
   * (used to replace the top minimap tracker box).
   * "bottom-bar" renders a subtle fixed bottom hairline rule on vertical pages.
   */
  variant?: "inline" | "bottom-bar";
}

const FRAME_COUNT = 4;
const PX_PER_FRAME = 50; // Cycle 1 frame every ~50px of scroll delta
const IDLE_RESET_MS = 220; // Return to Frame 1 (index 0) when idle

export function SlimeMoldAvatar({
  progress: controlledProgress,
  scrollPositionPx: controlledScrollPx,
  variant = "bottom-bar",
}: SlimeMoldAvatarProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const lastScrollRef = useRef<number>(0);
  const distanceAccumRef = useRef<number>(0);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const processScrollDelta = (newPos: number, newProgress: number) => {
    setProgress(Math.max(0, Math.min(1, newProgress)));

    const delta = newPos - lastScrollRef.current;
    lastScrollRef.current = newPos;

    if (Math.abs(delta) < 0.5) return;

    if (delta > 0) {
      setDirection(1);
    } else if (delta < 0) {
      setDirection(-1);
    }

    distanceAccumRef.current += Math.abs(delta);
    if (distanceAccumRef.current >= PX_PER_FRAME) {
      const steps = Math.floor(distanceAccumRef.current / PX_PER_FRAME);
      distanceAccumRef.current = distanceAccumRef.current % PX_PER_FRAME;
      setFrameIndex((prev) => (prev + steps) % FRAME_COUNT);
    }

    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
    }
    idleTimerRef.current = setTimeout(() => {
      setFrameIndex(0);
      distanceAccumRef.current = 0;
    }, IDLE_RESET_MS);
  };

  useEffect(() => {
    if (reducedMotion) return;
    if (controlledProgress === undefined || controlledScrollPx === undefined) {
      return;
    }
    const clampedProg = Math.max(0, Math.min(1, controlledProgress));
    setProgress(clampedProg);

    const delta = controlledScrollPx - lastScrollRef.current;
    lastScrollRef.current = controlledScrollPx;

    if (Math.abs(delta) < 0.25) return;

    if (delta > 0) {
      setDirection(1);
    } else if (delta < 0) {
      setDirection(-1);
    }

    distanceAccumRef.current += Math.abs(delta);
    if (distanceAccumRef.current >= PX_PER_FRAME) {
      const steps = Math.floor(distanceAccumRef.current / PX_PER_FRAME);
      distanceAccumRef.current = distanceAccumRef.current % PX_PER_FRAME;
      setFrameIndex((prev) => (prev + steps) % FRAME_COUNT);
    }

    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
    }
    idleTimerRef.current = setTimeout(() => {
      setFrameIndex(0);
      distanceAccumRef.current = 0;
    }, IDLE_RESET_MS);
  }, [controlledProgress, controlledScrollPx, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    if (controlledProgress !== undefined) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      processScrollDelta(scrollY, scrollY / maxScroll);
    };

    lastScrollRef.current = window.scrollY;
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [controlledProgress, reducedMotion]);

  useEffect(() => {
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, []);

  if (reducedMotion) return null;

  const spriteElement = (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none"
      style={{
        position: "absolute",
        bottom: variant === "inline" ? "4px" : "0px",
        left: `calc(${progress * 100}% - ${progress * 32}px)`,
        width: "32px",
        height: "32px",
        backgroundImage: `url('${assetPath("/assets/physarum_sprite.png")}')`,
        backgroundSize: "128px 32px",
        backgroundPosition: `${-frameIndex * 32}px 0px`,
        backgroundRepeat: "no-repeat",
        imageRendering: "pixelated",
        transform: `scaleX(${direction})`,
        transformOrigin: "center bottom",
      }}
    />
  );

  if (variant === "inline") {
    return (
      <div className="pointer-events-none absolute inset-0 hidden sm:block">
        {spriteElement}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-3 left-6 right-6 z-40 hidden sm:block select-none"
    >
      <div className="relative h-px w-full bg-stone-border/80">
        <div
          className="absolute left-0 top-0 h-px bg-plum/40"
          style={{ width: `${progress * 100}%` }}
        />
        {spriteElement}
      </div>
    </div>
  );
}
