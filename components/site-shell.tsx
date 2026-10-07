import Link from "next/link";
import type { ReactNode } from "react";
import { exploreGroups, navigation, siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-shell-header sticky top-0 z-50 border-b border-white/10 bg-[#080809]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-3 text-sm font-medium text-[#f4efe8]" aria-label="GrowthWithAI home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>{siteConfig.name}</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm text-[#d8d0c4] lg:flex">
          <details className="explore-menu relative">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 transition hover:text-white">
              Explore <span aria-hidden="true" className="text-xs">▾</span>
            </summary>
            <div className="mega-menu absolute left-0 top-full z-50 mt-5 grid w-[min(760px,90vw)] grid-cols-3 gap-8 rounded-3xl border border-white/10 bg-[#0d0d0f]/[.98] p-7 shadow-2xl backdrop-blur-2xl">
              {exploreGroups.map((group) => (
                <div key={group.title}>
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-red-300">{group.title}</p>
                  <ul className="space-y-3">
                    {group.links.map((item) => (
                      <li key={`${group.title}-${item.label}`}>
                        <Link href={item.href} className="text-sm transition hover:text-white">{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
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
                  <p className="mb-1 text-[10px] uppercase tracking-[0.18em] text-red-300">{group.title}</p>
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
            <summary aria-label="Open search" className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-white/10 text-[#d8d0c4] transition hover:border-red-400/50 hover:text-white">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                <circle cx="10.8" cy="10.8" r="6.5" stroke="currentColor" strokeWidth="1.7" />
                <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </summary>
            <form action="/search" className="absolute right-0 top-full z-50 mt-3 flex w-[min(360px,90vw)] gap-2 rounded-2xl border border-white/10 bg-[#0d0d0f] p-3 shadow-2xl">
              <label className="sr-only" htmlFor="site-search">Search GrowthWithAI</label>
              <input suppressHydrationWarning id="site-search" name="q" type="search" placeholder="Search guides and topics" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black px-3 py-2 text-sm text-white outline-none focus:border-red-400/70" />
              <button className="rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-400" type="submit">Search</button>
            </form>
          </details>
          <Link href="/guides" className="button-primary header-tools">Browse Guides <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </header>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <section className="page-hero border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="page-hero-copy max-w-4xl">
          {eyebrow ? (
            <p className="mb-4 inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-lime-300">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.06em] text-[#f4efe8] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle ? <p className="page-hero-subtitle mt-6 text-xl text-lime-300 sm:text-2xl">{subtitle}</p> : null}
          <p className="page-hero-description mt-6 max-w-2xl text-lg leading-8 text-[#d8d0c4]">{description}</p>
          {actions ? <div className="page-hero-actions mt-8 flex flex-wrap gap-4">{actions}</div> : null}
        </div>
      </div>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-3 text-xs uppercase tracking-[0.2em] text-lime-300">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-[-0.05em] text-[#f4efe8]">{title}</h2>
      <p className="mt-4 text-lg leading-8 text-[#d8d0c4]">{description}</p>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 pb-6 pt-8 sm:px-6 lg:px-8">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-[#d8d0c4]">
        <li>
          <Link href="/" className="hover:text-[#f4efe8]">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.href} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            <Link href={item.href} className="hover:text-[#f4efe8]">
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function SiteFooter() {
  return (
    <footer className="site-shell-footer border-t border-white/10 bg-[#0d0d0f]">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3 text-base font-medium text-[#f4efe8]">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            {siteConfig.name}
          </div>
          <p className="max-w-md text-sm leading-7 text-[#d8d0c4]">
            GrowthWithAI is an independent digital optimization publication with practical guides, detailed topic explainers and educational examples.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm uppercase tracking-[0.2em] text-[#f4efe8]">Explore</h3>
          <ul className="space-y-3 text-sm text-[#d8d0c4]">
            {navigation.slice(0, 7).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-[#f4efe8]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm uppercase tracking-[0.2em] text-[#f4efe8]">Contact</h3>
          <ul className="space-y-3 text-sm text-[#d8d0c4]">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-[#f4efe8]">
                {siteConfig.email}
              </a>
            </li>
            <li>
              <Link href="/resources" className="hover:text-[#f4efe8]">
                Resources
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-sm text-[#d8d0c4] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 {siteConfig.name}. Built for digital growth and optimization.</p>
          <div className="flex gap-5">
            <Link href="/resources">Resources</Link>
            <Link href="/guides">Guides</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
