"use client";

import React, { useState } from "react";
import { MediaAsset } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";
import clsx from "clsx";

interface MediaSlotProps {
  asset: MediaAsset;
  aspectClassName?: string;
  className?: string;
  imgClassName?: string;
  fit?: "cover" | "contain";
}

export function MediaSlot({
  asset,
  aspectClassName = "aspect-[16/10]",
  className,
  imgClassName,
  fit = "cover",
}: MediaSlotProps) {
  const [hasError, setHasError] = useState(false);

  const mediaFitClass =
    fit === "contain"
      ? "w-full h-full object-contain"
      : "w-full h-full object-cover";

  return (
    <div
      className={clsx(
        "relative w-full overflow-hidden bg-paper-subtle",
        aspectClassName,
        className
      )}
    >
      {!hasError ? (
        asset.type === "video" ? (
          <video
            src={assetPath(asset.path)}
            autoPlay
            loop
            muted
            playsInline
            onError={() => setHasError(true)}
            className={clsx(mediaFitClass, imgClassName)}
          />
        ) : (
          <img
            src={assetPath(asset.path)}
            alt={asset.caption}
            onError={() => setHasError(true)}
            className={clsx(mediaFitClass, imgClassName)}
          />
        )
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-paper-subtle border border-stone-border/60">
          <p className="font-serif italic text-lg text-ink-secondary max-w-md">
            {asset.caption}
          </p>
          <span className="mt-2 font-mono text-xs text-ink-muted">
            /public/assets/{asset.filename}
          </span>
        </div>
      )}
    </div>
  );
}
