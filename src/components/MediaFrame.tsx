"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { type Media, ui } from "@/data/portfolioData";
import { usePreferences } from "./Preferences";

type Props = Media & {
  /** Show play controls (used in the modal). */
  controls?: boolean;
};

/**
 * 16:9 loop, or a still when there is only a poster. Shows a blueprint-style
 * frame when there is neither.
 */
export function MediaFrame({ video, poster, controls = false }: Props) {
  const { t } = usePreferences();
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    // React leaves `muted` out of the server HTML, and browsers only
    // autoplay muted videos.
    element.muted = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.pause();
    } else {
      element.play().catch(() => {
        // Autoplay blocked (for example in low power mode): the poster stays.
      });
    }
  }, []);

  if (!video && poster) {
    return (
      <div className="relative aspect-video w-full bg-line">
        {/* The title next to it already names the work. */}
        <Image
          src={poster}
          alt=""
          fill
          sizes={
            controls
              ? "(min-width: 896px) 56rem, 100vw"
              : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover"
        />
      </div>
    );
  }

  if (!video || failed) {
    return (
      <div className="relative grid aspect-video w-full place-items-center overflow-hidden text-line">
        <svg
          aria-hidden="true"
          className="absolute inset-0 size-full"
          preserveAspectRatio="none"
          viewBox="0 0 16 9"
          fill="none"
          stroke="currentColor"
        >
          <path
            d="M0 0 16 9M16 0 0 9M8 0V9M0 4.5H16"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className="relative bg-paper px-3 py-1 font-mono text-soft text-xs">
          {t(ui.noVideo)}
        </span>
      </div>
    );
  }

  return (
    <video
      ref={ref}
      src={video}
      poster={poster}
      controls={controls}
      onError={() => setFailed(true)}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      className="block aspect-video w-full bg-line object-cover"
    />
  );
}
