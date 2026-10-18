"use client";

import { useEffect, useState } from "react";

const LOADING_DURATION = 3000;
const EXIT_DURATION = 1000;

export function GrowthIntro() {
  const [isLeaving, setIsLeaving] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let exitTimeout: number | undefined;
    const loadingTimeout = window.setTimeout(() => {
      setIsLeaving(true);

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setIsVisible(false);
        return;
      }

      exitTimeout = window.setTimeout(() => setIsVisible(false), EXIT_DURATION);
    }, LOADING_DURATION);

    return () => {
      window.clearTimeout(loadingTimeout);
      if (exitTimeout !== undefined) window.clearTimeout(exitTimeout);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`intro-loader${isLeaving ? " is-leaving" : ""}`}>
      <div className="intro-loader-content">
        <div className="intro-loader-title">
          <span>GrowthWith</span>
          <span className="intro-loader-accent">AI</span>
        </div>
        <div
          className="intro-loader-progress"
          role="progressbar"
          aria-label="Loading site"
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span />
        </div>
        <p className="intro-loader-status" aria-live="polite">
          Growing ideas
        </p>
      </div>
    </div>
  );
}
