import Link from "next/link";
import { Breadcrumbs, PageHero, SectionIntro } from "@/components/site-shell";
import { makeMetadata, resourceList } from "@/lib/site";

export const metadata = makeMetadata(
  "Resources and Optimization Reading List",
  "Explore practical resources for SEO, content strategy, UX, AI discovery, conversion, and performance improvement.",
  "/resources",
);

export default function ResourcesPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/resources", label: "Resources" }]} />
      <PageHero
        eyebrow="Resources"
        title="The best next step depends on the problem you’re solving."
        subtitle="SEO. AI search. Content. UX. Growth."
        description="Use these curated starting points to move from a strategic question into a cleaner, more practical optimization workflow."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Curated reading"
          title="Focus on the right framework before the next round of changes"
          description="The best resource path is the one that matches the real need: discovery, speed, conversion, UX, or content quality."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {resourceList.map((resource) => (
            <Link
              key={resource.title}
              href={resource.href}
              className="rounded-3xl border border-white/10 bg-[#111214] p-6 transition hover:border-lime-400/40"
            >
              <h2 className="text-2xl font-semibold text-[#f4efe8]">{resource.title}</h2>
              <p className="mt-4 text-[#d8d0c4]">{resource.summary}</p>
              <span className="mt-5 inline-flex text-sm font-medium text-lime-300">Explore →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
