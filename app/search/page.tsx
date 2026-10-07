import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs, PageHero } from "@/components/site-shell";
import { SearchExperience } from "@/components/search-experience";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Search",
  description: "Search GrowthWithAI guides and optimization topics.",
  alternates: { canonical: `${siteConfig.url}/search/` },
};

export default function SearchPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/search", label: "Search" }]} />
      <PageHero
        eyebrow="Search GrowthWithAI"
        title="Find a useful place to begin."
        description="Search the guides and optimization topics."
      />
      <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-10 text-sm text-zinc-400 sm:px-6 lg:px-8">Search is loading…</div>}>
        <SearchExperience />
      </Suspense>
    </>
  );
}
