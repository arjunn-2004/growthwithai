import Link from "next/link";
import { Breadcrumbs, PageHero, SectionIntro, JsonLd } from "@/components/site-shell";
import { exampleList, makeMetadata, optimizationExamples, siteConfig } from "@/lib/site";

export const metadata = makeMetadata(
  "SEO & UX Examples: Before and After",
  "Explore illustrative examples of clearer titles, descriptions, headings, links, image descriptions and calls to action.",
  "/examples",
);

export default function ExamplesPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/examples", label: "Examples" }]} />
     
      <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "SEO & UX Examples: Before and After",
      url: `${siteConfig.url}/examples/`,
      mainEntity: {
      "@type": "ItemList",
        itemListElement: exampleList.map((example, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: example.title,
          url: `${siteConfig.url}/examples/${example.slug}/`,
        })),
      },
    }} />
      
      <PageHero
        eyebrow="Optimization in practice"
        title="Small edits can make a page clearer."
        subtitle="Educational examples—not measured case studies."
        description="These before-and-after patterns illustrate editorial choices for clarity and usefulness. They are not case-study results, performance claims or guarantees that a change will affect search or conversion outcomes."
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Before / after"
          title="Clearer language. More useful structure."
          description="Use these as prompts for review, not universal templates. The right wording depends on the page, audience and context."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {optimizationExamples.map((example) => (
            <article key={example.type} className="premium-card p-5">
              <h2 className="text-sm font-semibold leading-6 text-lime-300">{example.type}</h2>
              <div className="mt-5 space-y-4">
                <p className="text-sm leading-6 text-zinc-400"><span className="mb-1 block text-xs uppercase tracking-wider text-zinc-500">Before</span>{example.before}</p>
                <p className="border-t border-white/10 pt-4 text-sm leading-6 text-white"><span className="mb-1 block text-xs uppercase tracking-wider text-lime-300">After</span>{example.after}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 border-t border-white/10 pt-12">
          <SectionIntro
            eyebrow="More to review"
            title="Explore more examples"
            description="See each pattern in a focused example page."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {exampleList.map((example) => (
              <Link
                key={example.slug}
                href={`/examples/${example.slug}/`}
                className="premium-card p-5"
              >
                <h2 className="text-lg font-semibold text-[#f4efe8]">{example.title}</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{example.summary}</p>
                <span className="card-link mt-4">Explore {example.title} <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </div>
        <p className="mt-7 rounded-2xl border border-white/10 bg-[#101012] p-5 text-sm leading-7 text-zinc-400">
          These examples are intentionally illustrative. No traffic, ranking, conversion, revenue or citation outcome has been measured or is implied.
        </p>
      </section>
    </>
  );
}
