import Link from "next/link";
import { Breadcrumbs, JsonLd, PageHero, SectionIntro } from "@/components/site-shell";
import { TopicGuide } from "@/components/topic-guide";
import { makeMetadata } from "@/lib/site";

export const metadata = makeMetadata(
  "App Store Optimization and App Visibility",
  "Improve app discoverability, conversion intent, and store listing quality with ASO frameworks for apps and digital products.",
  "/aso",
);

const asoFocus = [
  "Keyword and intent alignment in titles, subtitles, and search fields.",
  "App store listing structure that communicates product value clearly and quickly.",
  "Visual hierarchy and asset quality that improve trust and conversion intent.",
  "Review and conversion signals that strengthen discoverability over time.",
];

export default function AsoPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    headline: "App Store Optimization and App Visibility",
    description: "Improve app discoverability, conversion intent, and store listing quality with ASO frameworks for apps and digital products.",
    author: { "@type": "Organization", name: "GrowthWithAI" },
    publisher: { "@type": "Organization", name: "GrowthWithAI" },
    mainEntityOfPage: "https://growthwithai.pages.dev/aso",
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs items={[{ href: "/aso", label: "ASO" }]} />
      <PageHero
        eyebrow="ASO"
        title="Improve discoverability and conversion quality for apps."
        subtitle="App visibility. Store search. Listing quality. Retention."
        description="ASO is a mix of keyword strategy, conversion-focused UX, and product storytelling. Good app discovery depends on relevance, clarity, trust, and better alignment with intent."
        actions={
          <>
            <Link href="/guides" className="inline-flex rounded-full bg-lime-300 px-5 py-3 text-sm font-medium text-[#111111] transition hover:bg-lime-200">
              Browse practical guides
            </Link>
            <Link href="/content" className="inline-flex rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-[#f4efe8] transition hover:border-lime-400/60 hover:text-lime-300">
              Content optimization
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="App optimization"
          title="Every app listing should make value obvious before a click"
          description="Store discovery and product conversion are connected. Strong ASO helps people understand the product, trust the promise, and decide quickly."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {asoFocus.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-[#111214] p-5 text-[#d8d0c4]">
              {item}
            </div>
          ))}
        </div>
      </section>
      <TopicGuide topic="aso" />
    </>
  );
}
