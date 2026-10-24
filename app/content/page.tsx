import Link from "next/link";
import { Breadcrumbs, JsonLd, PageHero, SectionIntro } from "@/components/site-shell";
import { TopicGuide } from "@/components/topic-guide";
import { makeMetadata } from "@/lib/site";

export const metadata = makeMetadata(
  "Content Optimization and Search Intent Strategy",
  "Build useful content systems that combine search intent, answer quality, clarity, and conversion-ready structure.",
  "/content",
);

const contentLevers = [
  "Map content to search intent instead of chasing keyword volume alone.",
  "Design answer-first pages with clear hierarchy and useful summaries.",
  "Create topical clusters and supporting content that strengthen authority.",
  "Optimize for both user comprehension and system discoverability.",
];

export default function ContentPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    headline: "Content Optimization and Search Intent Strategy",
    description: "Build useful content systems that combine search intent, answer quality, clarity, and conversion-ready structure.",
    author: { "@type": "Organization", name: "GrowthWithAI" },
    publisher: { "@type": "Organization", name: "GrowthWithAI" },
    mainEntityOfPage: "https://growthwithai.pages.dev/content",
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs items={[{ href: "/content", label: "Content" }]} />
      <PageHero
        eyebrow="Content"
        title="Create content that is useful, distinct, and conversion-aware."
        subtitle="Search intent. Answer quality. Structure. Authority."
        description="Content strategy is no longer just about publishing volume. The best content is built to satisfy a real need, fit a clear intent, and support the wider conversion and discovery system."
        actions={
          <>
            <Link href="/guides" className="inline-flex rounded-full bg-lime-300 px-5 py-3 text-sm font-medium text-[#111111] transition hover:bg-lime-200">
              Start with guides
            </Link>
            <Link href="/seo" className="inline-flex rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-[#f4efe8] transition hover:border-lime-400/60 hover:text-lime-300">
              SEO foundations
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Content systems"
          title="Useful content is context-rich, clear, and built for action"
          description="Strong content systems work across discovery, trust, and conversion by aligning page structure to the user’s real intent and business goal."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {contentLevers.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-[#111214] p-5 text-[#d8d0c4]">
              {item}
            </div>
          ))}
        </div>
      </section>
      <TopicGuide topic="content" />
    </>
  );
}
