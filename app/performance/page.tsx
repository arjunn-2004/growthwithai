import Link from "next/link";
import { Breadcrumbs, JsonLd, PageHero, SectionIntro } from "@/components/site-shell";
import { TopicGuide } from "@/components/topic-guide";
import { makeMetadata } from "@/lib/site";

export const metadata = makeMetadata(
  "Performance Optimization and Core Web Vitals",
  "Improve site speed, user experience, and Core Web Vitals to support search visibility, retention, and conversion quality.",
  "/performance",
);

const performanceAreas = [
  "Reduce script load and improve server response quality for better perceived speed.",
  "Audit image compression, layout stability, and resource efficiency.",
  "Support Core Web Vitals through practical engineering and content decisions.",
  "Balance performance with UX quality so pages feel fast and trustworthy.",
];

export default function PerformancePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    headline: "Performance Optimization and Core Web Vitals",
    description: "Improve site speed, user experience, and Core Web Vitals to support search visibility, retention, and conversion quality.",
    author: { "@type": "Organization", name: "GrowthWithAI" },
    publisher: { "@type": "Organization", name: "GrowthWithAI" },
    mainEntityOfPage: "https://growthwithai.pages.dev/performance",
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs items={[{ href: "/performance", label: "Performance" }]} />
      <PageHero
        eyebrow="Performance"
        title="Deliver faster, calmer, more reliable digital experiences."
        subtitle="Core Web Vitals. Loading. UX quality. Conversion support."
        description="Speed is not only a technical metric. It affects trust, engagement, and the likelihood that users continue through your funnel."
        actions={
          <>
            <Link href="/seo" className="inline-flex rounded-full bg-lime-300 px-5 py-3 text-sm font-medium text-[#111111] transition hover:bg-lime-200">
              Check SEO basics
            </Link>
            <Link href="/ux" className="inline-flex rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-[#f4efe8] transition hover:border-lime-400/60 hover:text-lime-300">
              UX and conversion
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Key priorities"
          title="Performance should support both speed and confidence"
          description="High-performing pages reduce friction, build trust, and usually create a better environment for conversion and user retention."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {performanceAreas.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-[#111214] p-5 text-[#d8d0c4]">
              {item}
            </div>
          ))}
        </div>
      </section>
      <TopicGuide topic="performance" />
    </>
  );
}
