"use client";

import Link from "next/link";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { ExploreMenu } from "@/components/explore-menu";
import { exploreGroups, navigation } from "@/lib/site";

const THEME_STORAGE_KEY = "growthwithai-theme";
const THEME_CHANGE_EVENT = "growthwithai-theme-change";
const DESKTOP_COLUMNS = 16;
const MOBILE_COLUMNS = 10;
const MOBILE_BREAKPOINT = 768;
const GRID_RESIZE_DEBOUNCE_MS = 120;
// Tune these values to adjust the snap timing and covered hold.
const TILE_OPACITY_DURATION = 0.06;
const COVER_STAGGER_AMOUNT = 0.55;
const HOLD_DURATION = 0.5;
const REVEAL_STAGGER_AMOUNT = 0.5;
const REVEAL_TILE_OPACITY_DURATION = 0.06;
// Choose "brand", "reference", or "theme".
const TRANSITION_COLOR_MODE: "brand" | "reference" | "theme" = "brand";

type PixelCell = {
  id: number;
  x: number;
  y: number;
  color: string;
};

type PixelGrid = {
  columns: number;
  rows: number;
  size: number;
  width: number;
  height: number;
};

function getPixelGrid(): PixelGrid {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const columns = width < MOBILE_BREAKPOINT ? MOBILE_COLUMNS : DESKTOP_COLUMNS;
  const size = Math.ceil(width / columns);

  return {
    columns,
    rows: Math.ceil(height / size),
    size,
    width,
    height,
  };
}

function cssColor(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function getTileColor(nextTheme: boolean) {
  switch (TRANSITION_COLOR_MODE) {
    case "reference":
      return cssColor("--theme-transition-reference-tile");
    case "theme":
      return cssColor(nextTheme ? "--theme-transition-yellow-background" : "--theme-transition-black-background");
    default:
      return cssColor("--theme-transition-brand-tile");
  }
}

function getWordmarkTexture(width: number, height: number, nextTheme: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");

  if (!context) {
    console.error("Unable to create the theme transition wordmark canvas.");
    return "";
  }

  const fontSize = width <= 480
    ? Math.max(26.4, Math.min(width * 0.08, 36.8))
    : Math.max(32, Math.min(width * 0.052, 60.8));
  const tracking = -fontSize * 0.055;
  context.font = `800 ${fontSize}px "Cabinet Grotesk", sans-serif`;
  context.textBaseline = "alphabetic";
  const growth = Array.from("GrowthWith");
  const ai = Array.from("AI");
  const measure = (characters: string[]) =>
    characters.reduce((sum, character) => sum + context.measureText(character).width, 0) +
    tracking * Math.max(0, characters.length - 1);
  const growthWidth = measure(growth);
  const aiWidth = measure(ai);
  const wordGap = fontSize * 0.2;
  const textWidth = growthWidth + wordGap + aiWidth;

  context.clearRect(0, 0, width, height);
  const startX = (width - textWidth) / 2;
  const wordMetrics = context.measureText("GrowthWith AI");
  const baseline = height / 2 +
    (wordMetrics.actualBoundingBoxAscent - wordMetrics.actualBoundingBoxDescent) / 2;
  const themeTextColor = cssColor(nextTheme ? "--theme-transition-yellow-text" : "--theme-transition-black-text");
  const growthColor = TRANSITION_COLOR_MODE === "theme"
    ? themeTextColor
    : cssColor("--theme-transition-brand-text");
  const aiColor = TRANSITION_COLOR_MODE === "reference"
    ? cssColor("--theme-transition-reference-ai")
    : TRANSITION_COLOR_MODE === "theme"
      ? null
      : cssColor("--theme-transition-brand-ai");

  let cursorX = startX;
  context.fillStyle = growthColor;
  for (const character of growth) {
    context.fillText(character, cursorX, baseline);
    cursorX += context.measureText(character).width + tracking;
  }

  cursorX = startX + growthWidth + wordGap;
  if (aiColor) {
    context.fillStyle = aiColor;
  } else {
    const gradient = context.createLinearGradient(cursorX, 0, cursorX + aiWidth, 0);
    gradient.addColorStop(0, cssColor("--theme-transition-ai-gradient-start"));
    gradient.addColorStop(1, cssColor("--theme-transition-ai-gradient-end"));
    context.fillStyle = gradient;
  }
  for (const character of ai) {
    context.fillText(character, cursorX, baseline);
    cursorX += context.measureText(character).width + tracking;
  }

  return canvas.toDataURL("image/png");
}

function createPixelCells(grid: PixelGrid, nextTheme: boolean): PixelCell[] {
  const color = getTileColor(nextTheme);
  return Array.from({ length: grid.columns * grid.rows }, (_, id) => ({
    id,
    x: (id % grid.columns) * grid.size,
    y: Math.floor(id / grid.columns) * grid.size,
    color,
  }));
}

function getThemeSnapshot() {
  return document.documentElement.dataset.theme === "yellow";
}

function getServerThemeSnapshot() {
  return false;
}

function subscribeToTheme(onChange: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(THEME_CHANGE_EVENT, onChange);
}

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [transitionPhase, setTransitionPhase] = useState<"cover" | "reveal" | "idle">("idle");
  const [pixels, setPixels] = useState<PixelCell[]>([]);
  const [grid, setGrid] = useState<PixelGrid>({ columns: 0, rows: 0, size: 1, width: 0, height: 0 });
  const [wordmarkTexture, setWordmarkTexture] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const transitionInProgress = useRef(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const cellsRef = useRef<PixelCell[]>([]);
  const gridRef = useRef<PixelGrid>({ columns: 0, rows: 0, size: 1, width: 0, height: 0 });
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const unlockPageRef = useRef<(() => void) | null>(null);
  const rebuildGridRef = useRef<() => void>(() => {});
  const pendingResizeRef = useRef(false);
  const isNeoTheme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

  useEffect(() => {
    let scrolled = false;
    const updateScrollState = () => {
      const scrollY = window.scrollY;
      if (!scrolled && scrollY > 40) {
        scrolled = true;
        setIsScrolled(true);
      } else if (scrolled && scrollY < 12) {
        scrolled = false;
        setIsScrolled(false);
      }
    };

    window.scrollTo({ top: 0, behavior: "instant" });
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    let disposed = false;
    const rebuildGrid = (force = false) => {
      if (transitionInProgress.current) {
        pendingResizeRef.current = true;
        return;
      }

      const nextGrid = getPixelGrid();
      if (
        !force &&
        nextGrid.columns === gridRef.current.columns &&
        nextGrid.rows === gridRef.current.rows &&
        nextGrid.size === gridRef.current.size &&
        nextGrid.width === gridRef.current.width &&
        nextGrid.height === gridRef.current.height
      ) {
        return;
      }

      const nextCells = createPixelCells(nextGrid, getThemeSnapshot());
      gridRef.current = nextGrid;
      cellsRef.current = nextCells;
      setGrid(nextGrid);
      setPixels(nextCells);
      setWordmarkTexture(getWordmarkTexture(nextGrid.width, nextGrid.height, getThemeSnapshot()));
    };
    rebuildGridRef.current = rebuildGrid;

    let resizeTimer: number | null = null;
    const mountFrame = window.requestAnimationFrame(() => setIsMounted(true));
    rebuildGrid();
    void document.fonts.ready.then(() => {
      if (!disposed) rebuildGrid(true);
    });

    const onResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(rebuildGrid, GRID_RESIZE_DEBOUNCE_MS);
    };

    window.addEventListener("resize", onResize);
    return () => {
      disposed = true;
      window.removeEventListener("resize", onResize);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      window.cancelAnimationFrame(mountFrame);
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
      timelineRef.current?.kill();
      unlockPageRef.current?.();
      rebuildGridRef.current = () => {};
    };
  }, []);

  const applyTheme = (nextTheme: boolean) => {
    document.documentElement.dataset.theme = nextTheme ? "yellow" : "black";
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme ? "yellow" : "black");
    } catch (error) {
      console.error("Unable to save the selected theme.", error);
    }
  };

  const lockPage = () => {
    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousBodyPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    const bodyPaddingRight = Number.parseFloat(getComputedStyle(body).paddingRight) || 0;

    root.classList.add("theme-transition-active");
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) body.style.paddingRight = `${bodyPaddingRight + scrollbarWidth}px`;

    unlockPageRef.current = () => {
      root.classList.remove("theme-transition-active");
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      body.style.paddingRight = previousBodyPaddingRight;
      unlockPageRef.current = null;
    };
  };

  const finishTransition = () => {
    setTransitionPhase("idle");
    transitionInProgress.current = false;
    unlockPageRef.current?.();
    if (pendingResizeRef.current) {
      pendingResizeRef.current = false;
      rebuildGridRef.current();
    }
  };

  const toggleTheme = () => {
    if (transitionInProgress.current) return;

    const nextTheme = !getThemeSnapshot();
    transitionInProgress.current = true;
    lockPage();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme(nextTheme);
      finishTransition();
      return;
    }

    const activeGrid = gridRef.current.columns > 0 ? gridRef.current : getPixelGrid();
    const currentCells = cellsRef.current.length > 0
      ? cellsRef.current
      : createPixelCells(activeGrid, nextTheme);
    const tileColor = getTileColor(nextTheme);
    const nextCells = currentCells.map((cell) => ({ ...cell, color: tileColor }));
    const texture = getWordmarkTexture(activeGrid.width, activeGrid.height, nextTheme);
    gridRef.current = activeGrid;
    cellsRef.current = nextCells;
    setGrid(activeGrid);
    setPixels(nextCells);
    setWordmarkTexture(texture);
    setTransitionPhase("cover");

    if (animationFrameRef.current !== null) {
      window.cancelAnimationFrame(animationFrameRef.current);
    }
    animationFrameRef.current = window.requestAnimationFrame(() => {
      const overlay = overlayRef.current;
      const tiles = overlay ? Array.from(overlay.querySelectorAll<HTMLElement>(".theme-pixel-tile")) : [];

      if (!overlay || tiles.length === 0) {
        console.error("Unable to start the theme pixel transition: required elements are missing.");
        applyTheme(nextTheme);
        finishTransition();
        return;
      }

      gsap.set(tiles, { opacity: 0 });
      const coverEnd = COVER_STAGGER_AMOUNT + TILE_OPACITY_DURATION;
      const revealStart = coverEnd + HOLD_DURATION;

      const timeline = gsap.timeline({
        onComplete: () => {
          gsap.set(tiles, { opacity: 0 });
          finishTransition();
        },
      });
      timeline.to(
        tiles,
        {
          opacity: 1,
          duration: TILE_OPACITY_DURATION,
          ease: "none",
          stagger: { amount: COVER_STAGGER_AMOUNT, from: "random" },
        },
        0,
      );
      timeline.call(() => applyTheme(nextTheme), [], coverEnd + HOLD_DURATION / 2);
      timeline.call(() => setTransitionPhase("reveal"), [], revealStart);
      timeline.to(
        tiles,
        {
          opacity: 0,
          duration: REVEAL_TILE_OPACITY_DURATION,
          ease: "none",
          stagger: { amount: REVEAL_STAGGER_AMOUNT, from: "random" },
        },
        revealStart,
      );
      timelineRef.current = timeline;
    });
  };

  return (
    <>
      <header className={`site-shell-header sticky top-0 z-50 border-b border-white/10 bg-[#080809]/85 backdrop-blur-xl${isScrolled ? " is-scrolled" : ""}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="brand-wordmark" aria-label="GrowthWithAI home">
            <img
              src={isNeoTheme ? "/bot-logo-blue-yellow.svg" : "/growthwithai-logo.png"}
              alt="GrowthWithAI logo"
              width={36}
              height={36}
              />
            <span>GrowthWithAI</span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm text-[#d8d0c4] min-[1200px]:flex">
            <ExploreMenu />
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="nav-underline transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <button
              aria-label={`Switch to ${isNeoTheme ? "dark" : "yellow"} theme`}
              aria-pressed={isNeoTheme}
              className="neo-theme-toggle"
              onClick={toggleTheme}
              type="button"
            >
              <span aria-hidden="true">{isNeoTheme ? "◐" : "☀"}</span>
            </button>
            <details className="mobile-menu relative min-[1200px]:hidden">
              <summary className="cursor-pointer list-none rounded-full border border-white/10 px-3 py-2 text-xs text-zinc-300">Menu</summary>
              <nav aria-label="Mobile navigation" className="absolute right-0 top-full z-50 mt-3 grid min-w-52 gap-1 rounded-2xl border border-white/10 bg-[#0d0d0f] p-3 shadow-2xl">
                <p className="px-2 pt-2 text-[10px] uppercase tracking-[0.18em] text-lime-300">Explore</p>
                {exploreGroups.map((group) => (
                  <div key={group.title} className="px-2 py-2">
                    <p className="mb-1 text-[10px] uppercase tracking-[0.18em] text-lime-300">{group.title}</p>
                    {group.links.map((item) => (
                      <Link key={`${group.title}-${item.label}`} className="block rounded-lg px-2 py-1.5 text-sm text-zinc-300 hover:bg-white/5 hover:text-white" href={item.href}>{item.label}</Link>
                    ))}
                  </div>
                ))}
                {navigation.map((item) => (
                  <Link key={item.href} className="rounded-xl px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white" href={item.href}>{item.label}</Link>
                ))}
              </nav>
            </details>
            <details className="search-menu relative">
              <summary aria-label="Open search" className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-white/10 text-[#d8d0c4] transition hover:border-[#007FFF]/50 hover:text-white">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                  <circle cx="10.8" cy="10.8" r="6.5" stroke="currentColor" strokeWidth="1.7" />
                  <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </summary>
              <form action="/search" className="absolute right-0 top-full z-50 mt-3 flex w-[min(360px,90vw)] gap-2 rounded-2xl border border-white/10 bg-[#0d0d0f] p-3 shadow-2xl">
                <label className="sr-only" htmlFor="site-search">Search GrowthWithAI</label>
                <input suppressHydrationWarning id="site-search" name="q" type="search" placeholder="Search guides and topics" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black px-3 py-2 text-sm text-white outline-none focus:border-[#007FFF]/70" />
                <button className="rounded-xl bg-[#007FFF] px-4 py-2 text-sm font-semibold text-[#06111F] transition hover:bg-[#168CFF]" type="submit">Search</button>
              </form>
            </details>
          </div>
        </div>
      </header>
      {isMounted && createPortal(
        <div
          ref={overlayRef}
          aria-hidden="true"
          className={`theme-pixel-overlay${transitionPhase === "idle" ? "" : " is-active"}`}
          style={{
            "--pixel-columns": grid.columns,
            "--pixel-rows": grid.rows,
            "--pixel-size": `${grid.size}px`,
            "--pixel-width": `${grid.width}px`,
            "--pixel-height": `${grid.height}px`,
            "--wordmark-image": wordmarkTexture ? `url("${wordmarkTexture}")` : "none",
          } as CSSProperties}
        >
          {pixels.map((cell) => (
            <span
              key={cell.id}
              className="theme-pixel-tile"
              style={{
                backgroundColor: cell.color,
                "--tile-x": `${-cell.x}px`,
                "--tile-y": `${-cell.y}px`,
              } as CSSProperties}
            />
          ))}
        </div>,
        document.body,
      )}
    </>
  );
}
