import Link from "next/link";
import { Breadcrumbs, JsonLd, PageHero, SectionIntro } from "@/components/site-shell";
import { makeMetadata } from "@/lib/site";

export const metadata = makeMetadata(
  "About GrowthWithAI",
  "GrowthWithAI publishes practical guides, detailed topic explainers and educational examples about digital optimization.",
  "/about",
);

const principles = [
  "Digital optimization should be practical, not abstract.",
  "Better discovery, experience, and conversion work together.",
  "Useful content and clear systems beat keyword chasing and random experimentation.",
  "Optimization should support better decisions for people and digital products.",
];

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GrowthWithAI",
    url: "https://growthwithai.pages.dev/",
    email: "hello@growthwithai.com",
    description:
      "GrowthWithAI is an independent digital optimization publication covering search, apps, content, user experience, performance and conversion.",
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs items={[{ href: "/about", label: "About" }]} />
      <PageHero
        eyebrow="About"
        title="A practical publication for digital optimization."
        subtitle="Strategy, discovery, UX, content, and performance."
        description="GrowthWithAI publishes guides, detailed topic explainers and educational examples across search, apps, content, performance, UX and conversion. Tools and Labs are coming soon."
        actions={
          <Link href="/contact" className="button-primary">
            Contact GrowthWithAI
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Principles"
          title="Optimization should help digital products become clearer, more useful, and easier to trust"
          description="Our articles cover search, content, UX, technical quality and conversion thinking. The goal is practical learning and clear explanations—not claims of guaranteed outcomes."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {principles.map((principle) => (
            <div key={principle} className="rounded-2xl border border-white/10 bg-[#111214] p-5 text-[#d8d0c4]">
              {principle}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
