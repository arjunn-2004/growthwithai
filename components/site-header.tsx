"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ExploreMenu } from "@/components/explore-menu";
import { exploreGroups, navigation, siteConfig } from "@/lib/site";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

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

  return (
    <header className={`site-shell-header sticky top-0 z-50 border-b border-white/10 bg-[#080809]/85 backdrop-blur-xl${isScrolled ? " is-scrolled" : ""}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="brand-wordmark flex shrink-0 items-center gap-3 text-sm font-medium text-[#f4efe8]" aria-label="GrowthWithAI home">
          <span>{siteConfig.name}</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm text-[#d8d0c4] lg:flex">
          <ExploreMenu />
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="nav-underline transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <details className="mobile-menu relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-full border border-white/10 px-3 py-2 text-xs text-zinc-300">Menu</summary>
            <nav aria-label="Mobile navigation" className="absolute right-0 top-full z-50 mt-3 grid min-w-52 gap-1 rounded-2xl border border-white/10 bg-[#0d0d0f] p-3 shadow-2xl">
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
          <Link href="/guides" className="button-secondary header-tools">Browse Guides <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </header>
  );
}
