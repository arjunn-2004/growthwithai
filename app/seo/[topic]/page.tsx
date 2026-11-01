import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs, JsonLd } from "@/components/site-shell";
import { guideArticles, type GuideArticle } from "@/lib/guides";
import { makeMetadata, siteConfig } from "@/lib/site";
import { seoTopics } from "@/lib/seo-topics";

export function generateStaticParams() {
  return seoTopics.map(({ slug }) => ({ topic: slug }));
}

function findTopic(slug: string) {
  return seoTopics.find((topic) => topic.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string }>;
}): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = findTopic(slug);
  if (!topic) notFound();

  return makeMetadata(topic.metaTitle, topic.metaDescription, `/seo/${topic.slug}`);
}

function resolveGuides(slugs: GuideArticle["slug"][] | undefined) {
  return (slugs ?? [])
    .map((slug) => guideArticles.find((guide) => guide.slug === slug))
    .filter((guide): guide is GuideArticle => Boolean(guide));
}

export default async function SeoTopicPage({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic: slug } = await params;
  const topic = findTopic(slug);
  if (!topic) notFound();

  const canonical = `${siteConfig.url}/seo/${topic.slug}/`;
  const featuredGuide = topic.featuredGuideSlug
    ? guideArticles.find((guide) => guide.slug === topic.featuredGuideSlug)
    : undefined;

  if (topic.featuredGuideSlug && !featuredGuide) {
    throw new Error(`The featured guide for "${topic.slug}" is missing.`);
  }

  const relatedGuides = resolveGuides(topic.relatedGuideSlugs);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: topic.metaTitle,
    description: topic.metaDescription,
    url: canonical,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    isPartOf: {
      "@type": "CollectionPage",
      name: "SEO",
      url: `${siteConfig.url}/seo/`,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteConfig.url}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "SEO",
          item: `${siteConfig.url}/seo/`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: topic.title,
          item: canonical,
        },
      ],
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
    },
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs
        items={[
          { href: "/seo/", label: "SEO" },
          { href: `/seo/${topic.slug}/`, label: topic.title },
        ]}
      />

      <header className="relative overflow-hidden border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-5 sm:px-6 lg:px-8 lg:pb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-300">
            SEO topic hub
          </p>
          <h1 className="max-w-5xl text-[clamp(3rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.065em] text-[#f4efe8]">
            {topic.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400 sm:text-xl">
            {topic.description}
          </p>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
        <article>
          <p className="eyebrow">The topic</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white">
            What is {topic.title}?
          </h2>
          <p className="mt-4 text-base leading-8 text-zinc-300">
            {topic.definition}
          </p>
        </article>
        <article className="border-t border-white/10 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <p className="eyebrow">Why it matters</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white">
            Why {topic.title} matters
          </h2>
          <p className="mt-4 text-base leading-8 text-zinc-400">
            {topic.whyItMatters}
          </p>
        </article>
      </section>

      <section className="border-y border-white/10 bg-black/20">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-3xl">
            <p className="eyebrow">{topic.title} resource index</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
              Core areas to understand.
            </h2>
          </div>
          <div className="grid gap-x-10 md:grid-cols-2">
            {topic.sections.map((section) => (
              <section className="mb-8" key={section.heading}>
                <h3 className="border-b border-white/10 pb-3 text-xl font-semibold text-white">
                  {section.heading}
                </h3>
                <ul className="divide-y divide-white/10">
                  {section.items.map((item) => (
                    <li className="py-4" key={item.title}>
                      <h4 className="font-semibold text-zinc-200">{item.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-zinc-400">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      {topic.problems?.length ? (
        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
          <div>
            <p className="eyebrow">Troubleshooting</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white">
              Common {topic.title} problems
            </h2>
          </div>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {topic.problems.map((problem) => (
              <li className="py-4 text-sm leading-6 text-zinc-400" key={problem}>
                {problem}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {topic.checklist?.length ? (
        <section className="border-y border-white/10 bg-black/20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
            <div>
              <p className="eyebrow">Practical review</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white">
                {topic.title} checklist
              </h2>
            </div>
            <ol className="space-y-3">
              {topic.checklist.map((item, index) => (
                <li className="flex gap-4 text-sm leading-6 text-zinc-300" key={item}>
                  <span className="shrink-0 font-semibold text-yellow-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {topic.mistakes?.length ? (
        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
          <div>
            <p className="eyebrow">Common mistakes</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white">
              Avoid shortcuts that mislead.
            </h2>
          </div>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {topic.mistakes.map((mistake) => (
              <li className="py-4 text-sm leading-6 text-zinc-400" key={mistake}>
                {mistake}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {featuredGuide ? (
        <section className="border-y border-white/10 bg-black/20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
            <div>
              <p className="eyebrow">Featured guide</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.05em] text-white">
                Continue your learning.
              </h2>
            </div>
            <div>
              <Link
                className="text-xl font-semibold text-white transition hover:text-[#66b5ff]"
                href={`/guides/${featuredGuide.slug}/`}
              >
                {featuredGuide.title} <span aria-hidden="true">→</span>
              </Link>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
                {featuredGuide.description}
              </p>
            </div>
          </div>
        </section>
      ) : null}

      {relatedGuides.length ? (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-[-0.04em] text-white">
            Related articles
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {relatedGuides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  className="text-sm text-[#66b5ff] transition hover:text-white"
                  href={`/guides/${guide.slug}/`}
                >
                  {guide.title} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="eyebrow">Related SEO topics</p>
          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-4">
            <Link
              className="text-sm font-semibold text-[#66b5ff] transition hover:text-white"
              href="/seo/"
            >
              SEO hub <span aria-hidden="true">↑</span>
            </Link>
            {topic.relatedTopics.map((relatedTopic) => (
              <Link
                className="text-sm font-semibold text-[#66b5ff] transition hover:text-white"
                href={relatedTopic.href}
                key={relatedTopic.href}
              >
                {relatedTopic.label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
