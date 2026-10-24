import Link from "next/link";
import { Breadcrumbs, JsonLd, PageHero, SectionIntro } from "@/components/site-shell";
import { TopicGuide } from "@/components/topic-guide";
import { makeMetadata } from "@/lib/site";

export const metadata = makeMetadata(
  "Conversion Rate Optimization and Growth Testing",
  "Improve conversion quality with stronger messaging, cleaner paths, better UX, and smarter testing models for digital growth.",
  "/cro",
);

const croPrinciples = [
  "Segment user intent and align CTA language with what the visitor actually needs.",
  "Reduce unnecessary friction by simplifying layout, choice architecture, and page flow.",
  "Use experiments to test real user behavior, not assumptions about what should work.",
  "Connect conversion strategy to trust signals, clarity, and measurable intent.",
];

export default function CroPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    headline: "Conversion Rate Optimization and Growth Testing",
    description: "Improve conversion quality with stronger messaging, cleaner paths, better UX, and smarter testing models for digital growth.",
    author: { "@type": "Organization", name: "GrowthWithAI" },
    publisher: { "@type": "Organization", name: "GrowthWithAI" },
    mainEntityOfPage: "https://growthwithai.pages.dev/cro",
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs items={[{ href: "/cro", label: "CRO" }]} />
      <PageHero
        eyebrow="CRO"
        title="Turn more traffic into useful action."
        subtitle="UX clarity. Friction reduction. Testing. Growth loops."
        description="CRO is not about forcing more clicks. It is about improving the match between user intent, product value, and the path that helps a decision happen more smoothly."
        actions={
          <>
            <Link href="/ux" className="inline-flex rounded-full bg-lime-300 px-5 py-3 text-sm font-medium text-[#111111] transition hover:bg-lime-200">
              UX systems
            </Link>
            <Link href="/performance" className="inline-flex rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-[#f4efe8] transition hover:border-lime-400/60 hover:text-lime-300">
              Performance impact
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Growth testing"
          title="The best CRO programs start with intent, clarity, and evidence"
          description="Before testing design changes, clarify the user problem, the page promise, and the conversion goal. That creates stronger hypotheses and better quality learning."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {croPrinciples.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-[#111214] p-5 text-[#d8d0c4]">
              {item}
            </div>
          ))}
        </div>
      </section>
      <TopicGuide topic="cro" />
    </>
  );
}
