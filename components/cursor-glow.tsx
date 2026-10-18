"use client";

import { useEffect, useRef } from "react";

const glowTargets = ".premium-card:not(.featured-guide), .topic-pill, .button-primary, .button-secondary, .header-start-button, .hero-cta, .search-menu > summary, button, [role='button']";

export function CursorGlow() {
  const activeTarget = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let animationFrame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      pointerX = event.clientX;
      pointerY = event.clientY;
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        const target = document.elementFromPoint(pointerX, pointerY);
        const element = target?.closest(".featured-guide")
          ? null
          : target?.closest<HTMLElement>(glowTargets) ?? null;

        if (activeTarget.current !== element) {
          activeTarget.current?.style.setProperty("--cursor-glow-active", "0");
          activeTarget.current = element;
        }

        if (element) {
          const bounds = element.getBoundingClientRect();
          element.style.setProperty("--cursor-x", `${pointerX - bounds.left}px`);
          element.style.setProperty("--cursor-y", `${pointerY - bounds.top}px`);
          element.style.setProperty("--cursor-glow-active", "1");
        }

        document.querySelectorAll<HTMLElement>(".premium-card:not(.featured-guide)").forEach((card) => {
          if (card === element) return;

          const bounds = card.getBoundingClientRect();
          const x = Math.max(bounds.left, Math.min(pointerX, bounds.right));
          const y = Math.max(bounds.top, Math.min(pointerY, bounds.bottom));
          const distance = Math.hypot(pointerX - x, pointerY - y);
          const proximity = Math.max(0, 1 - distance / 220);

          card.style.setProperty("--cursor-x", `${x - bounds.left}px`);
          card.style.setProperty("--cursor-y", `${y - bounds.top}px`);
          card.style.setProperty("--cursor-glow-active", `${proximity * 0.16}`);
        });
      });
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      activeTarget.current?.style.removeProperty("--cursor-glow-active");
      activeTarget.current?.style.removeProperty("--cursor-x");
      activeTarget.current?.style.removeProperty("--cursor-y");
      document.querySelectorAll<HTMLElement>(".premium-card:not(.featured-guide)").forEach((card) => {
        card.style.removeProperty("--cursor-glow-active");
        card.style.removeProperty("--cursor-x");
        card.style.removeProperty("--cursor-y");
      });
    };
  }, []);

  return null;
}
