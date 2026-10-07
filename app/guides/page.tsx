import Link from "next/link";
import { Breadcrumbs, PageHero, SectionIntro } from "@/components/site-shell";
import { guideList, makeMetadata } from "@/lib/site";

export const metadata = makeMetadata(
  "Guides and Beginner Resources",
  "Browse practical guides for AEO, SEO, keyword research, search intent, on-page improvements and technical foundations.",
  "/guides",
);

export default function GuidesPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/guides", label: "Guides" }]} />
      <PageHero
        eyebrow="Guides"
        title="Practical learning for digital optimization work."
        subtitle="Clear explanations, practical workflows and useful examples."
        description="Start with the AEO topic cluster or explore SEO foundations. Each guide includes a table of contents, related reading and references."
        actions={
          <Link href="/resources" className="inline-flex rounded-full bg-lime-300 px-5 py-3 text-sm font-medium text-[#111111] transition hover:bg-lime-200">
            Browse resources
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Starter library"
          title="A practical reading path for growing your digital optimization knowledge"
          description="The collection starts with practical foundations, then moves into advanced strategy and optimization systems."
        />
        <div id="guide-list" className="grid gap-6 md:grid-cols-2">
          {guideList.map((guide) => (
            <article key={guide.slug} className="rounded-3xl border border-white/10 bg-[#111214] p-6">
              <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-lime-300">
                <span>{guide.category}</span>
                <span className="text-[#d8d0c4]">•</span>
                <span>{guide.difficulty}</span>
              </div>
              <h2 className="text-2xl font-semibold text-[#f4efe8]">{guide.title}</h2>
              <p className="mt-4 text-[#d8d0c4]">{guide.summary}</p>
              <div className="mt-5 flex items-center justify-between text-sm text-[#d8d0c4]">
                <span>{guide.readingTime}</span>
                <Link href={`/guides/${guide.slug}`} className="font-medium text-lime-300 hover:text-lime-200">
                  Read guide →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
