import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, JsonLd, PageHero } from "@/components/site-shell";
import { exampleList, makeMetadata } from "@/lib/site";
import SerpPreview from "@/components/SerpPreview";

export function generateStaticParams() {
  return exampleList.map((example) => ({ slug: example.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return (async () => {
    const { slug } = await params;
    const example = exampleList.find((item) => item.slug === slug);
    if (!example) {
      return makeMetadata("Example Not Found", "The requested example could not be found.", "/examples");
    }
    return makeMetadata(example.title, example.summary, `/examples/${example.slug}`);
  })();
}

const exampleBlueprint = {
  "serp-preview-pattern": {
    title: "SERP Preview Pattern",
    summary: "A clean title and meta description should immediately establish the page promise.",
    details: [
      "Lead with the user need and the specific outcome the page is designed to help with.",
      "Keep title language precise and meaningful rather than bloated and indistinct.",
      "Use the meta description to reinforce value, relevance, and context for search and answer experiences.",
    ],
  },
  "answer-snippet-structure": {
    title: "Answer Snippet Structure",
    summary: "Direct answers work best when supported by context and usable structure.",
    details: [
      "Begin with a short, direct answer to the user question.",
      "Add a supporting explanation that clarifies definitions, decisions, or process. ",
      "Keep structure scannable with headers, bullets, and links to related content.",
    ],
  },
  "landing-page-ux-audit": {
    title: "Landing Page UX Audit",
    summary: "Assess message clarity, visual hierarchy, trust signals, and friction points in a quick, structured review.",
    details: [
      "Review copy clarity and page objective before changing layout or buttons.",
      "Check if the headline, CTA, and supporting evidence are mutually reinforcing.",
      "Eliminate distractions that make it harder for the user to understand the next action.",
    ],
  },
} as const;

export default async function ExampleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>}) {
  const { slug } = await params;
  const example = exampleList.find((item) => item.slug === slug);
  if (!example) {
    notFound();
  }

  const detail = exampleBlueprint[slug as keyof typeof exampleBlueprint];
  if (!detail) {
    notFound();
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: detail.title,
    description: detail.summary,
    datePublished: "2026-10-18",
    dateModified: slug === "serp-preview-pattern" ? "2026-12-24" : undefined,
    author: { "@type": "Organization", name: "GrowthWithAI" },
    publisher: { "@type": "Organization", name: "GrowthWithAI" },
    mainEntityOfPage: `https://growthwithai.pages.dev/examples/${example.slug}`,
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs items={[{ href: "/examples", label: "Examples" }, { href: `/examples/${example.slug}`, label: detail.title }]} />
      <PageHero
        eyebrow="Example"
        title={detail.title}
        description={detail.summary}
        actions={
          <Link href="/examples" className="inline-flex rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-[#f4efe8] transition hover:border-lime-400/60 hover:text-lime-300">
            Explore more examples
          </Link>
        }
      />

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {slug === "serp-preview-pattern" && <SerpPreview />}
        <div className="rounded-[2rem] border border-white/10 bg-[#111214] p-6 sm:p-8">
          <ul className="space-y-4 text-[#d8d0c4]">
            {detail.details.map((item) => (
              <li key={item} className="rounded-2xl border border-white/10 bg-[#09090b] p-4">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </>
  );
}
