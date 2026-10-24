import Link from "next/link";
import {
  Breadcrumbs,
  JsonLd,
  SectionIntro,
} from "@/components/site-shell";
import { TopicGuide } from "@/components/topic-guide";
import { makeMetadata } from "@/lib/site";

export const metadata = makeMetadata(
  "SEO Guide: Technical, On-Page, Content & Off-Page SEO",
  "Learn SEO with practical guidance on technical SEO, on-page optimization, keyword research, search intent, internal linking, content, off-page SEO, and measurement.",
  "/seo",
);

const seoPrinciples = [
  {
    number: "01",
    title: "Technical SEO",
    description:
      "Improve crawling, indexing, canonical URLs, sitemaps, redirects, Core Web Vitals, structured data, and technical accessibility.",
  },
  {
    number: "02",
    title: "On-Page SEO",
    description:
      "Optimize titles, headings, page structure, content, internal links, images, and metadata around a clear search intent.",
  },
  {
    number: "03",
    title: "Keyword Research",
    description:
      "Understand the language people use, evaluate search intent, group related queries, and map topics to the right pages.",
  },
  {
    number: "04",
    title: "Content Optimization",
    description:
      "Create useful, accurate, well-structured content that directly serves the reader and supports broader topical depth.",
  },
  {
    number: "05",
    title: "Internal Linking",
    description:
      "Connect related pages using descriptive links so users and search engines can understand site relationships.",
  },
  {
    number: "06",
    title: "Off-Page SEO",
    description:
      "Build reputation and authority through relevant mentions, high-quality backlinks, digital PR, partnerships, and useful assets.",
  },
];

const searchProcess = [
  {
    number: "01",
    title: "Discover",
    description:
      "Search engines find URLs through links, sitemaps, and previously known pages.",
  },
  {
    number: "02",
    title: "Crawl",
    description:
      "Search engine bots request pages and check whether crawling is allowed.",
  },
  {
    number: "03",
    title: "Render",
    description:
      "Search systems process HTML, scripts, resources, content, and layout.",
  },
  {
    number: "04",
    title: "Index",
    description:
      "Eligible pages may be stored and understood within the search index.",
  },
  {
    number: "05",
    title: "Rank",
    description:
      "Search systems evaluate relevance, usefulness, context, and other signals for a query.",
  },
];

const onPageChecks = [
  {
    title: "Title",
    text: "Write a descriptive, intent-matched page title.",
  },
  {
    title: "Headings",
    text: "Use one clear H1 with logical H2 and H3 headings.",
  },
  {
    title: "Answer",
    text: "Address the primary search need early in the page.",
  },
  {
    title: "Links",
    text: "Use descriptive and relevant internal links.",
  },
  {
    title: "Images",
    text: "Optimize useful images, alt text, and surrounding context.",
  },
  {
    title: "Metadata",
    text: "Review metadata for clarity and search-result appeal.",
  },
];

const technicalGroups = [
  {
    title: "Crawling & Indexing",
    items: [
      "Crawlability",
      "robots.txt",
      "Robots directives",
      "XML sitemaps",
      "Canonical URLs",
      "Duplicate content",
    ],
  },
  {
    title: "Site Architecture",
    items: [
      "Internal linking",
      "Crawl depth",
      "Redirects",
      "HTTP status codes",
      "URL structure",
      "Navigation",
    ],
  },
  {
    title: "Rendering & Experience",
    items: [
      "JavaScript rendering",
      "Mobile usability",
      "Core Web Vitals",
      "Page performance",
      "HTTPS",
      "Accessibility",
    ],
  },
  {
    title: "Search Understanding",
    items: [
      "Structured data",
      "Semantic HTML",
      "Heading structure",
      "Content relationships",
      "Page signals",
      "Metadata consistency",
    ],
  },
];

const seoMistakes = [
  "Targeting keywords without understanding search intent.",
  "Creating multiple pages for nearly identical search intents.",
  "Blocking important pages from crawling or indexing.",
  "Using incorrect or inconsistent canonical URLs.",
  "Publishing thin, repetitive, or low-value content.",
  "Ignoring internal linking between related pages.",
  "Using manipulative or spammy backlink tactics.",
  "Changing URLs without implementing appropriate redirects.",
  "Focusing only on rankings instead of useful outcomes.",
  "Making SEO changes without documenting or measuring them.",
];

const auditSteps = [
  {
    number: "01",
    title: "Keyword",
    description: "What query or topic are we trying to serve?",
  },
  {
    number: "02",
    title: "Intent",
    description: "What does the searcher actually need?",
  },
  {
    number: "03",
    title: "SERP",
    description: "What pages, formats, and features are currently visible?",
  },
  {
    number: "04",
    title: "Page",
    description: "Does our page satisfy that need clearly?",
  },
  {
    number: "05",
    title: "Measure",
    description: "What changed after optimization?",
  },
];

export default function SeoPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Search Engine Optimization: A Practical SEO Guide",
    description:
      "Learn SEO across technical SEO, on-page optimization, keyword research, search intent, internal linking, content, off-page SEO, and measurement.",
    url: "https://growthwithai.pages.dev/seo/",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://growthwithai.pages.dev/seo/",
    },
    publisher: {
      "@type": "Organization",
      name: "GrowthWithAI",
      url: "https://growthwithai.pages.dev/",
    },
  };

  return (
    <>
      <JsonLd data={schema} />

      <Breadcrumbs items={[{ href: "/seo", label: "SEO" }]} />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mx-auto mb-5 inline-flex rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-yellow-300">
              SEO
            </p>

            <h1 className="mx-auto max-w-5xl text-[clamp(3rem,7vw,6.4rem)] font-semibold leading-[0.94] tracking-[-0.065em] text-[#f4efe8]">
              Search Engine Optimization:
              <span className="block text-zinc-300">
                A Practical SEO Guide
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-3xl text-xl font-medium leading-8 text-yellow-300 sm:text-2xl">
              Technical. On-page. Content. Internal linking. Authority signals.
            </p>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
              Learn how SEO works across crawling, indexing, keyword research,
              search intent, technical SEO, on-page optimization, internal
              linking, content, authority, and measurement.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/guides/technical-seo"
                className="button-primary"
              >
                Read Technical SEO
                <span aria-hidden="true">→</span>
              </Link>

              <Link href="/guides" className="button-secondary">
                Explore Guides
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK NAV */}
      <section className="border-b border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-3 px-4 py-5 sm:px-6 lg:px-8">
          {[
            ["#seo-basics", "SEO Basics"],
            ["#how-search-works", "How Search Works"],
            ["#keyword-strategy", "Keywords"],
            ["#on-page-seo", "On-Page"],
            ["#technical-seo", "Technical"],
            ["#off-page-seo", "Off-Page"],
            ["#seo-measurement", "Measurement"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-zinc-400 transition hover:border-yellow-400/40 hover:text-yellow-300"
            >
              {label}
            </a>
          ))}
        </div>
      </section>

      {/* WHAT IS SEO */}
      <section
        id="seo-basics"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="eyebrow">SEO fundamentals</p>

            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl">
              What is SEO?
            </h2>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[#111214]/80 p-7 sm:p-9">
            <p className="text-lg leading-8 text-zinc-300">
              Search Engine Optimization, or SEO, is the process of improving a
              website so relevant pages can be discovered, understood, indexed,
              and surfaced for useful search queries.
            </p>

            <p className="mt-5 text-lg leading-8 text-zinc-400">
              Effective SEO combines technical accessibility, search intent,
              useful content, internal linking, page experience, and authority
              signals. The goal is not simply to rank for more keywords, but to
              help the right pages appear for the right searches.
            </p>
          </div>
        </div>
      </section>

      {/* HOW SEARCH WORKS */}
      <section
        id="how-search-works"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8"
      >
        <SectionIntro
          eyebrow="How search works"
          title="SEO begins with discovery, crawling, rendering, indexing, and ranking"
          description="A page cannot compete in search if search engines cannot first find, access, understand, and index it."
        />

        <div className="relative mt-10">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-white/10 lg:block" />

          <div className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {searchProcess.map((item) => (
              <article
                key={item.title}
                className="group rounded-3xl border border-white/10 bg-[#101012] p-6 transition hover:-translate-y-1 hover:border-yellow-400/30"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-yellow-400/30 bg-black text-sm font-semibold text-yellow-300">
                  {item.number}
                </div>

                <h3 className="mt-6 text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CORE DISCIPLINES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Core disciplines"
          title="A sustainable SEO strategy connects multiple systems"
          description="Technical quality, useful content, search intent, internal structure, authority, and measurement work together rather than operating as isolated tasks."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {seoPrinciples.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#111214] p-7 transition hover:border-yellow-400/30"
            >
              <span className="absolute right-5 top-4 text-5xl font-semibold tracking-[-0.08em] text-white/[0.035]">
                {item.number}
              </span>

              <span className="text-xs font-semibold tracking-[0.22em] text-yellow-300">
                {item.number}
              </span>

              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em] text-white">
                {item.title}
              </h3>

              <p className="mt-4 leading-7 text-zinc-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* KEYWORD STRATEGY */}
      <section
        id="keyword-strategy"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="rounded-[2.25rem] border border-white/10 bg-[#101012] p-7 sm:p-10">
          <SectionIntro
            eyebrow="Keyword strategy"
            title="Start with search intent, not keyword volume alone"
            description="Keyword research works best when queries are grouped by the user problem they represent and mapped to a page that can genuinely satisfy that intent."
          />

          <div className="grid gap-5 lg:grid-cols-2">
            <article className="rounded-3xl border border-white/10 bg-black/25 p-7">
              <p className="eyebrow">Research</p>

              <h3 className="mt-4 text-2xl font-semibold text-white">
                Keyword Research
              </h3>

              <p className="mt-4 leading-8 text-zinc-400">
                Identify relevant search terms, long-tail queries, competitor
                opportunities, business value, and topic relationships before
                deciding what content to create.
              </p>

              <Link
                href="/guides/keyword-research"
                className="card-link mt-6"
              >
                Read the keyword research guide
                <span aria-hidden="true">→</span>
              </Link>
            </article>

            <article className="rounded-3xl border border-white/10 bg-black/25 p-7">
              <p className="eyebrow">Intent</p>

              <h3 className="mt-4 text-2xl font-semibold text-white">
                Search Intent
              </h3>

              <p className="mt-4 leading-8 text-zinc-400">
                Determine whether someone wants to learn, navigate, compare, or
                take action, then match the page format and content depth to
                that need.
              </p>

              <Link
                href="/guides/search-intent"
                className="card-link mt-6"
              >
                Read the search intent guide
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* ON-PAGE SEO */}
      <section
        id="on-page-seo"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="eyebrow">On-page SEO</p>

            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.055em] text-white">
              Make every page easy to understand
            </h2>

            <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-400">
              Strong on-page SEO aligns titles, headings, content, links,
              images, and metadata with one clear search intent.
            </p>

            <Link
              href="/guides/on-page-seo"
              className="button-secondary mt-7"
            >
              Complete On-Page Guide
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {onPageChecks.map((item, index) => (
              <article
                key={item.title}
                className="rounded-3xl border border-white/10 bg-[#111214] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.2em] text-yellow-300">
                    0{index + 1}
                  </span>

                  <span className="text-xs uppercase tracking-[0.16em] text-zinc-600">
                    {item.title}
                  </span>
                </div>

                <p className="mt-5 text-base leading-7 text-zinc-300">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL SEO */}
      <section
        id="technical-seo"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8"
      >
        <SectionIntro
          eyebrow="Technical SEO"
          title="Make important pages accessible, indexable, and reliable"
          description="Technical SEO removes barriers that can prevent search engines from discovering, crawling, rendering, or correctly indexing important pages."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {technicalGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-[1.75rem] border border-white/10 bg-[#111214] p-7"
            >
              <h3 className="text-xl font-semibold text-white">
                {group.title}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-black/30 px-3 py-2 text-sm text-zinc-400"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <Link
          href="/guides/technical-seo"
          className="card-link mt-7"
        >
          Read the complete Technical SEO guide
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      {/* INTERNAL LINKING */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#101012]">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-7 sm:p-10">
              <p className="eyebrow">Internal linking</p>

              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.055em] text-white">
                Build a clear path through your topics
              </h2>

              <p className="mt-5 leading-8 text-zinc-400">
                Internal links help users discover related information and help
                search engines understand relationships between important
                pages.
              </p>

              <p className="mt-4 leading-8 text-zinc-400">
                Use descriptive anchor text instead of generic phrases such as
                “click here.” Link hub pages downward and supporting pages back
                toward their parent topic.
              </p>
            </div>

            <div className="flex items-center justify-center border-t border-white/10 bg-black/25 p-7 lg:border-l lg:border-t-0 sm:p-10">
              <div className="w-full max-w-xl">
                {[
                  "SEO Hub",
                  "Pillar Guide",
                  "Supporting Guide",
                  "Related Topic",
                ].map((item, index) => (
                  <div key={item}>
                    <div className="rounded-2xl border border-white/10 bg-[#111214] px-5 py-4 text-center font-medium text-white">
                      {item}
                    </div>

                    {index < 3 ? (
                      <div className="py-2 text-center text-yellow-300">
                        ↓
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OFF-PAGE */}
      <section
        id="off-page-seo"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8"
      >
        <SectionIntro
          eyebrow="Authority and relevance"
          title="SEO also extends beyond your own pages"
          description="Relevant mentions, trusted references, accurate business information, and genuine authority strengthen how a website is understood beyond its own content."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-[2rem] border border-white/10 bg-[#111214] p-8">
            <p className="eyebrow">Off-Page SEO</p>

            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">
              Earn trust beyond your pages.
            </h3>

            <p className="mt-5 leading-8 text-zinc-400">
              Off-page SEO builds reputation and authority outside your own
              website through relevant backlinks, digital PR, original
              research, partnerships, useful resources, and legitimate mentions.
            </p>
          </article>

          <article
            id="local-seo"
            className="scroll-mt-28 rounded-[2rem] border border-white/10 bg-[#111214] p-8"
          >
            <p className="eyebrow">Local SEO</p>

            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">
              Make local information dependable.
            </h3>

            <p className="mt-5 leading-8 text-zinc-400">
              Local SEO improves visibility for location-based searches. Keep
              business names, addresses, contact details, service areas, local
              pages, and supported business profiles accurate and consistent.
            </p>
          </article>
        </div>
      </section>

      {/* MEASUREMENT */}
      <section
        id="seo-measurement"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8"
      >
        <SectionIntro
          eyebrow="SEO measurement"
          title="Measure what changed before deciding what worked"
          description="SEO performance should be evaluated using search visibility, traffic quality, indexing, and meaningful user outcomes rather than relying on one metric."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <article className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#111214] p-8">
            <span className="absolute right-6 top-4 text-7xl font-semibold text-white/[0.025]">
              GSC
            </span>

            <p className="eyebrow">Search performance</p>

            <h3 className="mt-4 text-3xl font-semibold text-white">
              Google Search Console
            </h3>

            <p className="mt-4 leading-7 text-zinc-400">
              Understand how pages are discovered and perform within Google
              Search.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              {[
                "Impressions",
                "Clicks",
                "CTR",
                "Position",
                "Queries",
                "Pages",
                "Indexing",
                "Devices",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-zinc-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </article>

          <article className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#111214] p-8">
            <span className="absolute right-6 top-4 text-7xl font-semibold text-white/[0.025]">
              GA4
            </span>

            <p className="eyebrow">Site behavior</p>

            <h3 className="mt-4 text-3xl font-semibold text-white">
              Google Analytics
            </h3>

            <p className="mt-4 leading-7 text-zinc-400">
              Understand what users do after arriving on your website.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              {[
                "Users",
                "Sessions",
                "Landing Pages",
                "Engagement",
                "Events",
                "Conversions",
                "Source",
                "Medium",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-zinc-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="mt-5 rounded-2xl border border-yellow-400/20 bg-yellow-400/[0.04] p-6">
          <p className="leading-7 text-zinc-300">
            <strong className="text-yellow-300">
              Simple way to remember it:
            </strong>{" "}
            Search Console tells you how people found the site through Google.
            Analytics tells you what they did after landing.
          </p>
        </div>
      </section>

      {/* COMMON MISTAKES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Common SEO mistakes"
          title="SEO problems are often caused by the wrong diagnosis"
          description="Avoid optimizing blindly. First determine whether the problem is technical, relevance-related, competitive, content-related, or caused by changing demand."
        />

        <div className="grid gap-x-8 gap-y-3 md:grid-cols-2">
          {seoMistakes.map((item, index) => (
            <div
              key={item}
              className="flex gap-4 border-b border-white/10 py-5"
            >
              <span className="shrink-0 text-sm font-semibold text-yellow-300">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p className="leading-7 text-zinc-400">
                {item}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SEO WORKFLOW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2.25rem] border border-white/10 bg-[#101012] p-7 sm:p-10">
          <SectionIntro
            eyebrow="SEO workflow"
            title="Diagnose before fixing"
            description="A repeatable workflow makes it easier to separate technical problems from intent, content, competitive, and measurement issues."
          />

          <div className="grid gap-4 md:grid-cols-5">
            {auditSteps.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-black/25 p-5"
              >
                <span className="text-xs font-semibold tracking-[0.18em] text-yellow-300">
                  {item.number}
                </span>

                <h3 className="mt-4 text-lg font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REUSABLE LEARNING SECTION */}
      <TopicGuide topic="seo" />
    </>
  );
}