import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs, JsonLd } from "@/components/site-shell";
import { guideArticles } from "@/lib/guides";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return guideArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = guideArticles.find((guide) => guide.slug === slug);
  if (!article) return { title: "Guide not found" };

  const canonical = `${siteConfig.url}/guides/${article.slug}/`;
  return {
    title: article.metaTitle,
    description: article.description,
    alternates: { canonical },
    openGraph: {
      title: article.metaTitle,
      description: article.description,
      url: canonical,
      siteName: siteConfig.name,
      type: "article",
      publishedTime: `${article.publishedAt}T00:00:00.000Z`,
      modifiedTime: `${article.updatedAt}T00:00:00.000Z`,
      images: [
        {
          url: siteConfig.defaultImage,
          width: 1200,
          height: 630,
          alt: "GrowthWithAI brand preview",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.metaTitle,
      description: article.description,
    },
  };
}

function articleId(heading: string) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = guideArticles.find((guide) => guide.slug === slug);
  if (!article) notFound();

  const canonical = `${siteConfig.url}/guides/${article.slug}/`;
  const relatedArticles = article.related
    .map((relatedSlug) => guideArticles.find((guide) => guide.slug === relatedSlug))
    .filter((related): related is (typeof guideArticles)[number] => Boolean(related));

  const seoTopicLinks: Record<string, { href: string; label: string; description: string }> = {
    "technical-seo": {
      href: "/seo/technical-seo/",
      label: "Explore Technical SEO",
      description: "Browse the technical SEO topic hub and its core areas.",
    },
    "on-page-seo": {
      href: "/seo/on-page-seo/",
      label: "Explore On-Page SEO",
      description: "Browse the on-page SEO topic hub and its page-level resources.",
    },
    "keyword-research": {
      href: "/seo/keyword-research/",
      label: "Explore Keyword Research",
      description: "Browse the keyword research hub and its planning resources.",
    },
    "search-intent": {
      href: "/seo/keyword-research/",
      label: "Explore Keyword Research",
      description: "Explore how search intent fits into keyword research and content planning.",
    },
  };
  const topicLink = article.category === "AI Search"
    ? {
        href: "/ai-search",
        label: "Explore AI Search",
        description: "See the complete AEO guide cluster and related learning paths.",
      }
    : seoTopicLinks[article.slug] ?? {
        href: "/seo",
        label: "Explore SEO",
        description: "Explore the SEO hub and choose a practical topic to continue learning.",
      };
  const seoTopicBreadcrumb = seoTopicLinks[article.slug];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    mainEntityOfPage: { "@type": "CollectionPage", "@id": canonical },
    articleSection: article.category,
    timeRequired: `PT${Number.parseInt(article.readingTime, 10)}M`,
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs items={[
        ...(article.category === "AI Search"
          ? [
              { href: "/guides", label: "Guides" },
              { href: "/ai-search", label: "AI Search" },
            ]
          : [
              { href: "/seo/", label: "SEO" },
              ...(seoTopicBreadcrumb
                ? [{ href: seoTopicBreadcrumb.href, label: seoTopicBreadcrumb.label.replace("Explore ", "") }]
                : []),
            ]),
        { href: `/guides/${article.slug}`, label: article.title },
      ]} />
      <header className="mx-auto max-w-5xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
        <p className="eyebrow">{article.category}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.06em] text-white sm:text-5xl lg:text-6xl">{article.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-400">{article.description}</p>
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-400">
          <span>By {siteConfig.name}</span>
          <span>Published <time dateTime={article.publishedAt}>{article.publishedAt}</time></span>
          <span>Updated <time dateTime={article.updatedAt}>{article.updatedAt}</time></span>
          <span>{article.readingTime}</span>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_17rem] lg:px-8">
        <article className="min-w-0 rounded-[2rem] border border-white/10 bg-[#101012] p-6 sm:p-9">
          <nav aria-label="Table of contents" className="mb-10 rounded-2xl border border-white/10 bg-black/35 p-5">
            <h2 className="font-semibold text-white">In this guide</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-400 marker:text-[#007FFF]">
              {article.sections.map((section) => (
                <li key={section.heading}><a className="hover:text-white" href={`#${articleId(section.heading)}`}>{section.heading}</a></li>
              ))}
              <li><a className="hover:text-white" href="#references">References</a></li>
            </ol>
          </nav>
          <div className="space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} id={articleId(section.heading)} className="scroll-mt-28">
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{section.heading}</h2>
                <div className="mt-4 space-y-4 text-[1.02rem] leading-8 text-zinc-300">
                  {section.paragraphs.map((paragraph) => 
                  <p key={paragraph}>{paragraph}</p>)}
                </div>
                {section.bullets ? (
                  <ul className="mt-5 list-disc space-y-2 pl-6 leading-7 text-zinc-300 marker:text-[#007FFF]">
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                ) : null}
                {section.links?.length ? (
                <div className="mt-5 flex flex-col gap-2">
                  {section.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-sm font-medium text-[#007FFF] transition hover:text-white"
                    >
                      {link.label} <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              ) : null}
              </section>
            ))}
          </div>

          <section id="references" className="mt-12 border-t border-white/10 pt-8">
            <h2 className="text-2xl font-semibold text-white">References</h2>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              {article.references.map((reference) => (
                <li key={reference.href}>
                  <a className="underline decoration-white/20 underline-offset-4 transition hover:text-white" href={reference.href} target="_blank" rel="noreferrer">
                    {reference.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-[#101012] p-5">
            <h2 className="font-semibold text-white">Related guides</h2>
            <ul className="mt-4 space-y-4">
              {relatedArticles.map((related) => (
                <li key={related.slug}>
                  <Link className="text-sm leading-6 text-zinc-300 transition hover:text-[#007FFF]" href={`/guides/${related.slug}`}>{related.title} <span aria-hidden="true">→</span></Link>
                </li>
              ))}
            </ul>
          </div>
          <Link 
            href={topicLink.href}
            className="block rounded-3xl border border-[#007FFF]/20 bg-[#007FFF]/[.06] p-5 transition hover:border-[#007FFF]/50">
            <span className="eyebrow">Topic</span>
            <span className="mt-2 block font-semibold text-white">{topicLink.label}</span>
            <span className="mt-2 block text-sm leading-6 text-zinc-400">{topicLink.description}</span>
          </Link>
        </aside>
      </div>
    </>
  );
}
