import Link from "next/link";
import { Breadcrumbs, JsonLd, PageHero, SectionIntro } from "@/components/site-shell";
import { TopicGuide } from "@/components/topic-guide";
import { makeMetadata } from "@/lib/site";

export const metadata = makeMetadata(
  "UX Strategy and Interface Optimization",
  "Improve digital product clarity, flow, usefulness, and trust with better UX systems and stronger interface decisions.",
  "/ux",
);

const uxSignals = [
  "Clear hierarchy and confident visual direction that reduce uncertainty.",
  "Simple interactions with strong labels, accessible contrast, and focus states.",
  "Content design that makes decisions easier without overwhelming the user.",
  "Trust-building details that reinforce credibility throughout the journey.",
];

export default function UxPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    headline: "UX Strategy and Interface Optimization",
    description: "Improve digital product clarity, flow, usefulness, and trust with better UX systems and stronger interface decisions.",
    author: { "@type": "Organization", name: "GrowthWithAI" },
    publisher: { "@type": "Organization", name: "GrowthWithAI" },
    mainEntityOfPage: "https://growthwithai.pages.dev/ux",
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs items={[{ href: "/ux", label: "UX" }]} />
      <PageHero
        eyebrow="UX"
        title="Design digital experiences that feel clear and intentional."
        subtitle="Clarity. Flow. Trust. Decision support."
        description="User experience is the bridge between discovery and action. Good UX reduces uncertainty, supports user intent, and creates stronger business outcomes without unnecessary friction."
        actions={
          <>
            <Link href="/cro" className="inline-flex rounded-full bg-lime-300 px-5 py-3 text-sm font-medium text-[#111111] transition hover:bg-lime-200">
              CRO alignment
            </Link>
            <Link href="/performance" className="inline-flex rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-[#f4efe8] transition hover:border-lime-400/60 hover:text-lime-300">
              Performance support
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="UX quality"
          title="The goal is better decisions, not more noise"
          description="Good UX creates a faster path through the product experience. It helps users understand the value, navigate with confidence, and move toward action."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {uxSignals.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-[#111214] p-5 text-[#d8d0c4]">
              {item}
            </div>
          ))}
        </div>
      </section>
      <TopicGuide topic="ux" />
    </>
  );
}
