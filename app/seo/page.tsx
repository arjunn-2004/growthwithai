import Link from "next/link";
import { Breadcrumbs, JsonLd, PageHero, SectionIntro } from "@/components/site-shell";
import { TopicGuide } from "@/components/topic-guide";
import { makeMetadata } from "@/lib/site";

export const metadata = makeMetadata(
  "SEO Strategy and Technical Search Optimization",
  "Learn practical SEO strategy, technical SEO, on-page optimization, internal linking, schema, and content systems for better digital visibility.",
  "/seo",
);

const seoPrinciples = [
  "Technical foundations that help search engines crawl and understand your site.",
  "On-page structure that signals intent, clarity, and topical depth.",
  "Internal linking patterns that improve distribution and user journeys.",
  "Schema and structured data that support discoverability and rich result eligibility.",
  "Content systems built around search intent and answer quality.",
];

export default function SeoPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    headline: "SEO Strategy and Technical Search Optimization",
    description:
      "Learn practical SEO strategy, technical SEO, on-page optimization, internal linking, schema, and content systems for better digital visibility.",
    author: {
      "@type": "Organization",
      name: "GrowthWithAI",
    },
    publisher: {
      "@type": "Organization",
      name: "GrowthWithAI",
      logo: {
        "@type": "ImageObject",
        url: "https://growthwithai.pages.dev/logo.png",
      },
    },
    mainEntityOfPage: "https://growthwithai.pages.dev/seo",
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs items={[{ href: "/seo", label: "SEO" }]} />
      <PageHero
        eyebrow="SEO"
        title="Build a stronger organic and discoverability foundation."
        subtitle="Technical. On-page. Content. Internal linking. Authority signals."
        description="SEO is not just rankings. It is the system behind how well your digital product is crawled, understood, trusted, and surfaced across search and answer experiences."
        actions={
          <>
            <Link href="/guides/technical-seo" className="inline-flex rounded-full bg-lime-300 px-5 py-3 text-sm font-medium text-[#111111] transition hover:bg-lime-200">
              Read the technical SEO guide
            </Link>
            <Link href="/guides" className="inline-flex rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-[#f4efe8] transition hover:border-lime-400/60 hover:text-lime-300">
              Explore guides
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Core disciplines"
          title="A sustainable SEO strategy balances discovery, trust, and experience"
          description="The strongest SEO systems link technical quality, content authority, experience, and conversion understanding. They protect performance and improve long-term visibility."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {seoPrinciples.map((item, index) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-[#111214] p-5 text-[#d8d0c4]">
              {index === 0 ? <span id="technical-seo" className="scroll-mt-28">{item}</span> : item}
            </div>
          ))}
        </div>
      </section>

      <section id="off-page-seo" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-white/10 bg-[#111214] p-6">
            <p className="eyebrow">Off-Page SEO</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Earn trust beyond your pages.</h2>
            <p className="mt-3 leading-7 text-zinc-400">Build credible references through useful work, genuine relationships and accurate business information. Avoid purchased or manipulative links and focus on reputation that makes sense to your audience.</p>
          </article>
          <article id="local-seo" className="scroll-mt-28 rounded-3xl border border-white/10 bg-[#111214] p-6">
            <p className="eyebrow">Local SEO</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Make local information dependable.</h2>
            <p className="mt-3 leading-7 text-zinc-400">Keep location, service and contact details accurate across the pages and profiles you manage. Describe the places and services you actually serve, and make it easy for people to confirm the information.</p>
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-[#111214] p-6 sm:p-8">
          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[#f4efe8]">Technical SEO checklist</h2>
          <ul className="mt-6 space-y-4 text-[#d8d0c4]">
            <li>• Confirm crawlability, robots directives, and canonical behavior.</li>
            <li>• Review page speed, Core Web Vitals, and mobile usability.</li>
            <li>• Ensure semantic HTML, clean heading structure, and accessible navigation.</li>
            <li>• Add schema where it improves context and answer quality.</li>
            <li>• Maintain consistent internal linking and path clarity for content silos.</li>
          </ul>
        </div>
      </section>
      <TopicGuide topic="seo" />
    </>
  );
}
