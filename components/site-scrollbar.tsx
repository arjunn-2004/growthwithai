"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type ScrollMetrics = {
  height: number;
  top: number;
  scrollableHeight: number;
  scrollY: number;
};

function getScrollMetrics(): ScrollMetrics {
  const viewportHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;
  const scrollableHeight = Math.max(0, documentHeight - viewportHeight);
  const height = scrollableHeight > 0
    ? Math.min(viewportHeight, Math.max(36, (viewportHeight / documentHeight) * viewportHeight))
    : 0;
  const scrollY = window.scrollY;
  const top = scrollableHeight > 0
    ? (scrollY / scrollableHeight) * (viewportHeight - height)
    : 0;

  return { height, top, scrollableHeight, scrollY };
}

export function SiteScrollbar() {
  const [metrics, setMetrics] = useState<ScrollMetrics>({
    height: 0,
    top: 0,
    scrollableHeight: 0,
    scrollY: 0,
  });
  const dragRef = useRef<{ pointerY: number; scrollY: number } | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setMetrics(getScrollMetrics()));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(document.documentElement);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (scrollY: number) => {
    window.scrollTo({ top: scrollY, behavior: "instant" });
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { pointerY: event.clientY, scrollY: window.scrollY };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || metrics.scrollableHeight === 0) return;

    const movableTrackHeight = window.innerHeight - metrics.height;
    if (movableTrackHeight <= 0) return;
    const scrollPerPixel = metrics.scrollableHeight / movableTrackHeight;
    scrollTo(dragRef.current.scrollY + (event.clientY - dragRef.current.pointerY) * scrollPerPixel);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const pageStep = window.innerHeight * 0.9;
    let target: number | null = null;

    switch (event.key) {
      case "ArrowDown":
        target = window.scrollY + 40;
        break;
      case "ArrowUp":
        target = window.scrollY - 40;
        break;
      case "PageDown":
        target = window.scrollY + pageStep;
        break;
      case "PageUp":
        target = window.scrollY - pageStep;
        break;
      case "Home":
        target = 0;
        break;
      case "End":
        target = metrics.scrollableHeight;
        break;
      default:
        return;
    }

    event.preventDefault();
    scrollTo(target);
  };

  if (metrics.height === 0) return null;

  const scrollPercent = metrics.scrollableHeight > 0
    ? Math.round((metrics.scrollY / metrics.scrollableHeight) * 100)
    : 0;

  return (
    <div
      aria-label="Page scroll position"
      aria-controls="site-scroll-content"
      aria-orientation="vertical"
      aria-valuemax={metrics.scrollableHeight}
      aria-valuemin={0}
      aria-valuenow={metrics.scrollY}
      aria-valuetext={`${scrollPercent}%`}
      className="site-scrollbar"
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="scrollbar"
      style={{ height: `${metrics.height}px`, top: `${metrics.top}px` }}
      tabIndex={0}
    />
  );
}
