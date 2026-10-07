"use client";

import { useEffect, useRef } from "react";

const glowTargets = ".premium-card, .topic-pill, .button-primary, .button-secondary";

export function CursorGlow() {
  const activeTarget = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const handlePointerMove = (event: PointerEvent) => {
      const element = event.target instanceof Element
        ? event.target.closest<HTMLElement>(glowTargets)
        : null;

      if (activeTarget.current !== element) {
        activeTarget.current?.style.removeProperty("--cursor-x");
        activeTarget.current?.style.removeProperty("--cursor-y");
        activeTarget.current = element;
      }

      if (!element) return;

      const bounds = element.getBoundingClientRect();
      element.style.setProperty("--cursor-x", `${event.clientX - bounds.left}px`);
      element.style.setProperty("--cursor-y", `${event.clientY - bounds.top}px`);
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      activeTarget.current?.style.removeProperty("--cursor-x");
      activeTarget.current?.style.removeProperty("--cursor-y");
    };
  }, []);

  return null;
}
