"use client";

import { useEffect, useRef } from "react";
import { BASE_PATH } from "@/lib/env";

/**
 * Silent looping clip behind the home hero (school footage, B/W like the photos).
 * Starts only after the page has loaded, so it never competes with the first paint,
 * and stays on the poster frame for "reduce motion" or data-saver users.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    const start = () => {
      v.preload = "auto";
      v.play().catch(() => {});
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return (
    <video
      ref={ref}
      className="hero__video"
      src={`${BASE_PATH}/video/hero-snowboard.mp4`}
      poster={`${BASE_PATH}/images/hero-snowboard-poster.jpg`}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
