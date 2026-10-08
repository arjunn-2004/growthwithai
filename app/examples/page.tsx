import { Breadcrumbs, PageHero, SectionIntro } from "@/components/site-shell";
import { makeMetadata, optimizationExamples } from "@/lib/site";

export const metadata = makeMetadata(
  "Optimization in Practice: Educational Before-and-After Examples",
  "Explore illustrative examples of clearer titles, descriptions, headings, links, image descriptions and calls to action.",
  "/examples",
);

export default function ExamplesPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/examples", label: "Examples" }]} />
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
        <p className="mt-7 rounded-2xl border border-white/10 bg-[#101012] p-5 text-sm leading-7 text-zinc-400">
          These examples are intentionally illustrative. No traffic, ranking, conversion, revenue or citation outcome has been measured or is implied.
        </p>
      </section>
    </>
  );
}
