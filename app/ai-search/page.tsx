import Link from "next/link";
import { Breadcrumbs, JsonLd, PageHero, SectionIntro } from "@/components/site-shell";
import { TopicGuide } from "@/components/topic-guide";
import { guideArticles } from "@/lib/guides";
import { makeMetadata } from "@/lib/site";

export const metadata = makeMetadata(
  "AI Search Optimization and LLM Visibility",
  "Explore practical guidance on Answer Engine Optimization, answer-first content, evidence and discovery in AI-assisted search.",
  "/ai-search",
);

const aiAreas = [
  "Write direct, well-contextualized answers to real audience questions.",
  "Use clear terminology, useful headings and a coherent subject structure.",
  "Support factual claims with reliable sources and explain important limits.",
  "Treat appearance in any search or answer interface as an outcome to observe—not a result to promise.",
];

export default function AiSearchPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    headline: "AI Search Optimization and LLM Visibility",
    description: "Practical guidance on Answer Engine Optimization, answer-first content, evidence and discovery in AI-assisted search.",
    mainEntity: guideArticles.filter((guide) => guide.category === "AI Search").map((guide) => ({
      "@type": "Article",
      headline: guide.title,
      url: `https://growthwithai.pages.dev//guides/${guide.slug}`,
    })),
    mainEntityOfPage: "https://growthwithai.pages.dev//ai-search",
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs items={[{ href: "/ai-search", label: "AI Search" }]} />
      <PageHero
        eyebrow="AI Search"
        title="Make useful answers easier to understand and discover."
        subtitle="AEO. GEO. LLM visibility. Answer quality."
        description="Answer Engine Optimization focuses on direct, useful answers with enough context to be understood. These practices can improve clarity, but no structure guarantees selection or citation by a search product."
        actions={
          <>
            <Link href="/guides/answer-engine-optimization" className="button-primary">
              Read AEO guides
            </Link>
            <Link href="/content" className="button-secondary">
              Content strategy
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="What matters"
          title="Answer-first content is easier to understand, cite, and trust"
          description="AI discovery rewards clarity, directness, and context. The most useful pages answer real questions with semantic precision, supporting detail, and clean structure."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {aiAreas.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-[#111214] p-5 text-[#d8d0c4]">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="AEO learning path"
          title="The complete Answer Engine Optimization guide cluster"
          description="Start with the pillar guide, then explore the comparison, practical workflow and educational examples."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {guideArticles.filter((guide) => guide.category === "AI Search").map((guide) => (
            <Link href={`/guides/${guide.slug}`} key={guide.slug} className="premium-card p-5">
              <span className="eyebrow">{guide.slug === "answer-engine-optimization" ? "Pillar guide" : guide.category}</span>
              <h2 className="mt-2 text-lg font-semibold text-white">{guide.title}</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{guide.description}</p>
              <span className="card-link mt-4">Read guide <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
      </section>
      <TopicGuide topic="aiSearch" />
    </>
  );
}
