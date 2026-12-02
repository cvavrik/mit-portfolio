"use client";

import React, {
  useEffect,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import { assetPath } from "@/lib/paths";

export interface OatScrubberHandle {
  updateScroll: (progress: number, scrollPx: number) => void;
}

interface OatFlakeScrubberProps {
  onScrub: (ratio: number) => void;
  oatCount?: number;
}

const FRAME_COUNT = 4;
const PX_PER_FRAME = 48;
const IDLE_RESET_MS = 200;
const REGEN_DELAY_MS = 1200;

export const OatFlakeScrubber = forwardRef<
  OatScrubberHandle,
  OatFlakeScrubberProps
>(function OatFlakeScrubber({ onScrub, oatCount = 19 }, ref) {
  const [reducedMotion, setReducedMotion] = useState(false);

  const spriteRef = useRef<HTMLDivElement | null>(null);
  const oatElsRef = useRef<(HTMLImageElement | null)[]>([]);
  const eatenSetRef = useRef<Set<number>>(new Set());
  const timersRef = useRef<Map<number, ReturnType<typeof setTimeout>>>(
    new Map()
  );

  const lastScrollRef = useRef<number>(0);
  const distAccumRef = useRef<number>(0);
  const frameIndexRef = useRef<number>(0);
  const directionRef = useRef<1 | -1>(1);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((t) => clearTimeout(t));
      timers.clear();
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      updateScroll(progress: number, scrollPx: number) {
        if (reducedMotion) return;

        const clamped = Math.max(0, Math.min(1, progress));
        const delta = scrollPx - lastScrollRef.current;
        lastScrollRef.current = scrollPx;

        // 1. Update sprite position directly via DOM (zero React re-renders)
        if (spriteRef.current) {
          spriteRef.current.style.left = `calc(${clamped * 100}% - ${
            clamped * 32
          }px)`;

          if (Math.abs(delta) >= 0.25) {
            if (delta > 0) directionRef.current = 1;
            else if (delta < 0) directionRef.current = -1;

            distAccumRef.current += Math.abs(delta);
            if (distAccumRef.current >= PX_PER_FRAME) {
              const steps = Math.floor(distAccumRef.current / PX_PER_FRAME);
              distAccumRef.current = distAccumRef.current % PX_PER_FRAME;
              frameIndexRef.current =
                (frameIndexRef.current + steps) % FRAME_COUNT;
            }

            spriteRef.current.style.backgroundPosition = `${
              -frameIndexRef.current * 32
            }px 0px`;
            spriteRef.current.style.transform = `scaleX(${directionRef.current})`;

            if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
            idleTimerRef.current = setTimeout(() => {
              frameIndexRef.current = 0;
              distAccumRef.current = 0;
              if (spriteRef.current) {
                spriteRef.current.style.backgroundPosition = "0px 0px";
              }
            }, IDLE_RESET_MS);
          }
        }

        // 2. Eat oats under the slime mold & schedule delayed regeneration (direct DOM style updates)
        const eatRadius = 0.055;
        for (let i = 0; i < oatCount; i++) {
          const oatPos = i / (oatCount - 1);
          if (Math.abs(oatPos - clamped) < eatRadius) {
            const el = oatElsRef.current[i];
            if (el && !eatenSetRef.current.has(i)) {
              eatenSetRef.current.add(i);
              el.style.transition =
                "opacity 110ms ease-out, transform 110ms ease-out";
              el.style.opacity = "0";
              el.style.transform = "scale(0.15)";
            }

            const existing = timersRef.current.get(i);
            if (existing) clearTimeout(existing);

            const timer = setTimeout(() => {
              eatenSetRef.current.delete(i);
              const targetEl = oatElsRef.current[i];
              if (targetEl) {
                targetEl.style.transition =
                  "opacity 450ms cubic-bezier(0.22, 1, 0.36, 1), transform 450ms cubic-bezier(0.22, 1, 0.36, 1)";
                targetEl.style.opacity = "0.88";
                targetEl.style.transform = "scale(1)";
              }
              timersRef.current.delete(i);
            }, REGEN_DELAY_MS);

            timersRef.current.set(i, timer);
          }
        }
      },
    }),
    [oatCount, reducedMotion]
  );

  return (
    <div
      className="relative flex items-center gap-[10px] px-2 pt-6 pb-1.5 cursor-pointer"
      title="Click to scrub"
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const clickRatio = Math.max(
          0,
          Math.min(1, (e.clientX - rect.left) / rect.width)
        );
        onScrub(clickRatio);
      }}
    >
      {Array.from({ length: oatCount }).map((_, i) => (
        <img
          key={i}
          ref={(el) => {
            oatElsRef.current[i] = el;
          }}
          src={assetPath("/assets/oat_flake.png")}
          alt=""
          aria-hidden="true"
          draggable={false}
          style={{
            width: "10px",
            height: "10px",
            imageRendering: "pixelated",
            opacity: 0.88,
            transform: "scale(1)",
          }}
        />
      ))}

      {!reducedMotion && (
        <div
          ref={spriteRef}
          aria-hidden="true"
          className="pointer-events-none hidden sm:block select-none"
          style={{
            position: "absolute",
            bottom: "4px",
            left: "0px",
            width: "32px",
            height: "32px",
            backgroundImage: `url('${assetPath("/assets/physarum_sprite.png")}')`,
            backgroundSize: "128px 32px",
            backgroundPosition: "0px 0px",
            backgroundRepeat: "no-repeat",
            imageRendering: "pixelated",
            transform: "scaleX(1)",
            transformOrigin: "center bottom",
            willChange: "left, transform",
          }}
        />
      )}
    </div>
  );
});
