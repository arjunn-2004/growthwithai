import Link from "next/link";
import type { ReactNode } from "react";
import { navigation, siteConfig } from "@/lib/site";
import SocialFlipButton from "@/components/ui/social-flip-button";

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
                <Link href={item.href} className="nav-underline hover:text-[#f4efe8]">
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
              <a href={`mailto:${siteConfig.email}`} className="nav-underline hover:text-[#f4efe8]">
                {siteConfig.email}
              </a>
            </li>
            <li>
              <Link href="/resources" className="nav-underline hover:text-[#f4efe8]">
                Resources
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 text-sm text-[#d8d0c4] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 {siteConfig.name}. Built for digital growth and optimization.</p>
          <SocialFlipButton className="justify-end" />
        </div>
      </div>
    </footer>
  );
}
