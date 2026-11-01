import Link from "next/link";
import { Breadcrumbs, JsonLd } from "@/components/site-shell";
import { makeMetadata, siteConfig } from "@/lib/site";

export const metadata = makeMetadata(
  "SEO: A Practical Search Engine Optimization Hub",
  "Explore practical SEO resources for technical SEO, on-page optimization, off-page SEO, local SEO and keyword research.",
  "/seo",
);

const searchStages = [
  {
    title: "Discover",
    description: "Search systems find URLs through links, sitemaps and known pages.",
  },
  {
    title: "Crawl",
    description: "Automated systems request pages and check whether they can access them.",
  },
  {
    title: "Render",
    description: "HTML, resources and scripts are processed to understand the page.",
  },
  {
    title: "Index",
    description: "Eligible content may be stored and understood in the search index.",
  },
  {
    title: "Rank",
    description:
      "Search systems select and order results based on relevance and other query-specific signals.",
  },
];

const seoDisciplines = [
  {
    title: "Technical SEO",
    description:
      "Makes important pages accessible, crawlable, renderable and indexable.",
  },
  {
    title: "On-Page SEO",
    description:
      "Improves individual pages through titles, headings, content, internal links and search intent.",
  },
  {
    title: "Off-Page SEO",
    description:
      "Builds authority and trust through relevant mentions, backlinks and reputation signals.",
  },
  {
    title: "Local SEO",
    description:
      "Improves visibility for location-based searches and local business discovery.",
  },
  {
    title: "Keyword Research",
    description:
      "Connects audience language, search intent and business priorities to the right pages.",
  },
];

const seoSystems = [
  "Technical access",
  "Search intent",
  "Useful content",
  "Internal structure",
  "Authority",
  "Measurement",
];

const seoWorkflow = [
  "Understand the audience",
  "Research the query and intent",
  "Check technical accessibility",
  "Improve the page and internal links",
  "Measure and iterate",
];

const measurementTools = [
  {
    title: "Google Search Console",
    metrics: ["Impressions", "Clicks", "Queries", "Pages", "Indexing signals"],
  },
  {
    title: "Google Analytics",
    metrics: ["Landing pages", "Engagement", "Events", "Conversions"],
  },
];

const seoTopicHubs = [
  {
    slug: "technical-seo",
    title: "Technical SEO",
    topics: "Crawling · Indexing · Rendering",
    description:
      "Understand how search engines access, process and interpret your website.",
    cta: "Explore Technical SEO",
  },
  {
    slug: "on-page-seo",
    title: "On-Page SEO",
    topics: "Titles · Headings · Content · Internal Links",
    description:
      "Improve individual pages so they are useful, clear and aligned with search intent.",
    cta: "Explore On-Page SEO",
  },
  {
    slug: "off-page-seo",
    title: "Off-Page SEO",
    topics: "Backlinks · Authority · Digital PR",
    description:
      "Understand how reputation and relevant external references support visibility.",
    cta: "Explore Off-Page SEO",
  },
  {
    slug: "local-seo",
    title: "Local SEO",
    topics: "Local Intent · Business Profiles · Citations",
    description:
      "Improve visibility for location-based searches and local discovery.",
    cta: "Explore Local SEO",
  },
  {
    slug: "keyword-research",
    title: "Keyword Research",
    topics: "Intent · Clustering · Mapping · Prioritization",
    description:
      "Connect search demand and user intent to the right pages.",
    cta: "Explore Keyword Research",
  },
];

const relatedAreas = [
  { href: "/ai-search/", label: "AI Search" },
  { href: "/content/", label: "Content Optimization" },
  { href: "/performance/", label: "Performance" },
];

function Arrow() {
  return (
    <span aria-hidden="true" className="arrow-shift">
      →
    </span>
  );
}

export default function SeoPage() {
  const canonical = `${siteConfig.url}/seo/`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "SEO: A Practical Search Engine Optimization Hub",
    description:
      "Explore practical SEO resources for technical SEO, on-page optimization, off-page SEO, local SEO and keyword research.",
    url: canonical,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
    },
  };

  return (
    <>
      <JsonLd data={schema} />
      <Breadcrumbs items={[{ href: "/seo", label: "SEO" }]} />

      <header className="relative overflow-hidden border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-5 sm:px-6 sm:pb-14 lg:px-8">
          <div className="max-w-4xl">
            <p className="mb-4 inline-flex rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-yellow-300">
              Search engine optimization
            </p>
            <h1 className="text-[clamp(2.6rem,5vw,4.25rem)] font-semibold leading-[1] tracking-[-0.06em] text-[#f4efe8]">
              SEO, made practical.
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
              Learn how search engines discover and understand pages, how the
              main SEO disciplines work together, and where to go deeper based
              on what you need to improve.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#seo-topics" className="button-primary">
                Explore SEO topics <Arrow />
              </Link>
              <Link href="/guides/" className="button-secondary">
                Browse all guides <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:px-8 lg:py-16">
        <div>
          <p className="eyebrow">SEO fundamentals</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
            What is SEO?
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
            Search engine optimization is the process of improving a website so
            relevant pages can be discovered, understood, indexed and presented
            for useful searches. No single tactic works in isolation: a strong
            foundation connects how a site works with what people need.
          </p>
        </div>
        <div className="premium-card p-5 sm:p-6">
          <h3 className="text-xl font-semibold tracking-[-0.03em] text-white">
            SEO brings together
          </h3>
          <ul className="mt-4 grid gap-3 text-sm leading-6 text-zinc-300 sm:grid-cols-2 sm:text-base">
            {[
              "Technical accessibility",
              "Content relevance",
              "Search intent",
              "Authority",
              "Local signals",
              "Measurement",
            ].map((area) => (
              <li className="border-t border-white/10 pt-3" key={area}>
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-white/10 bg-black/20">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-7 max-w-3xl">
            <p className="eyebrow">How search works</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
              From discovery to a useful result
            </h2>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {searchStages.map((stage, index) => (
              <li className="premium-card p-5" key={stage.title}>
                <span className="text-xs font-semibold tracking-[0.2em] text-yellow-300">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-7 max-w-3xl">
          <p className="eyebrow">Main parts of SEO</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
            Five disciplines, one search experience
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {seoDisciplines.map((discipline) => (
            <article className="premium-card p-5 sm:p-6" key={discipline.title}>
              <h3 className="text-xl font-semibold tracking-[-0.03em] text-white">
                {discipline.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-zinc-400 sm:text-base">
                {discipline.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-black/20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:px-8 lg:py-16">
          <div>
            <p className="eyebrow">How SEO areas work together</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
              Connected work compounds.
            </h2>
          </div>
          <div>
            <ol className="divide-y divide-white/10 border-y border-white/10">
              {seoSystems.map((system, index) => (
                <li
                  className="flex items-center gap-4 py-3"
                  key={system}
                >
                  <span className="w-7 shrink-0 text-xs font-semibold tracking-[0.16em] text-yellow-300">
                    0{index + 1}
                  </span>
                  <span className="text-base font-semibold text-white sm:text-lg">
                    {system}
                  </span>
                  {index < seoSystems.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="ml-auto text-lg text-[#66b5ff]"
                    >
                      ↓
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm leading-7 text-zinc-400 sm:text-base">
              Strong SEO happens when these systems support each other. A
              useful page cannot perform if search engines cannot access it,
              while perfect crawlability cannot rescue content that does not
              satisfy the user’s intent.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-7 max-w-3xl">
          <p className="eyebrow">A simple SEO workflow</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
            Start with the people you want to help.
          </h2>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {seoWorkflow.map((step, index) => (
            <li className="premium-card p-5" key={step}>
              <span className="text-xs font-semibold tracking-[0.2em] text-yellow-300">
                0{index + 1}
              </span>
              <h3 className="mt-3 text-lg font-semibold leading-6 text-white sm:text-xl">
                {step}
              </h3>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-white/10 bg-black/20">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-7 max-w-3xl">
            <p className="eyebrow">SEO measurement</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
              See discovery and what follows.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {measurementTools.map((tool) => (
              <article className="premium-card p-5 sm:p-6" key={tool.title}>
                <h3 className="text-xl font-semibold tracking-[-0.03em] text-white">
                  {tool.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {tool.metrics.map((metric) => (
                    <li
                      className="rounded-full border border-white/10 px-3 py-1 text-sm text-zinc-300"
                      key={metric}
                    >
                      {metric}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm leading-7 text-zinc-400 sm:text-base">
            Search Console helps explain discovery in Google Search. Analytics
            helps explain what happened after arrival.
          </p>
        </div>
      </section>

      <section
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
        id="seo-topics"
      >
        <div className="mb-7 max-w-3xl">
          <p className="eyebrow">Explore SEO topics</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
            Choose where to go deeper.
          </h2>
          <p className="mt-3 text-base leading-7 text-zinc-400">
            Each topic hub focuses on one area of SEO and points you toward
            practical ways to learn more.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {seoTopicHubs.map((topic) => (
            <Link
              className="premium-card group block p-5 sm:p-6"
              href={`/seo/${topic.slug}/`}
              key={topic.slug}
            >
              <h3 className="text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl">
                {topic.title}
              </h3>
              <p className="mt-2 text-xs font-semibold tracking-wide text-yellow-300 sm:text-sm">
                {topic.topics}
              </p>
              <p className="mt-3 text-sm leading-6 text-zinc-400 sm:text-base">
                {topic.description}
              </p>
              <span className="card-link mt-5">
                {topic.cta} <Arrow />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="eyebrow">Related areas</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">
              Keep exploring.
            </h2>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {relatedAreas.map((area) => (
              <li key={area.href}>
                <Link
                  className="text-sm font-semibold text-[#66b5ff] transition hover:text-white"
                  href={area.href}
                >
                  {area.label} <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
