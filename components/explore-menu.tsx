"use client";

import Link from "next/link";
import { useEffect, useRef, type FocusEvent, type KeyboardEvent } from "react";
import { exploreGroups } from "@/lib/site";

export function ExploreMenu() {
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const closeOnOutsidePointer = (event: globalThis.PointerEvent) => {
      const menu = menuRef.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, []);

  const closeOnBlur = (event: FocusEvent<HTMLDetailsElement>) => {
    if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) {
      event.currentTarget.open = false;
    }
  };

  const closeOnEscape = (event: KeyboardEvent<HTMLDetailsElement>) => {
    if (event.key === "Escape" && menuRef.current?.open) {
      menuRef.current.open = false;
      menuRef.current.querySelector("summary")?.focus();
    }
  };

  return (
    <details
      className="explore-menu relative"
      onBlur={closeOnBlur}
      onKeyDown={closeOnEscape}
      ref={menuRef}
    >
      <summary className="nav-underline flex cursor-pointer list-none items-center gap-1.5 transition hover:text-white">
        Explore <span aria-hidden="true" className="text-xs">▾</span>
      </summary>
      <div className="mega-menu absolute left-0 top-full z-50 mt-5 grid w-[min(760px,90vw)] grid-cols-3 gap-8 rounded-3xl border border-white/10 bg-[#0d0d0f]/[.98] p-7 shadow-2xl backdrop-blur-2xl">
        {exploreGroups.map((group) => (
          <div key={group.title}>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-lime-300">{group.title}</p>
            <ul className="space-y-3">
              {group.links.map((item) => (
                <li key={`${group.title}-${item.label}`}>
                  <Link href={item.href} className="nav-underline inline-block text-sm transition hover:text-white">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}
