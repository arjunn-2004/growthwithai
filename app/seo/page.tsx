import Link from "next/link";
import {Breadcrumbs, JsonLd, PageHero, SectionIntro} from "@/components/site-shell";
import { TopicGuide } from "@/components/topic-guide";
import { makeMetadata } from "@/lib/site";

export const metadata = makeMetadata(
  "SEO Guide: Technical, On-Page, Content & Off-Page SEO",
  "Learn SEO with practical guidance on technical SEO, on-page optimization, keyword research, search intent, internal linking, content, off-page SEO, and measurement.",
  "/seo",
);

const seoPrinciples = [
  {
    title: "Technical SEO",
    description:
      "Improve crawling, indexing, canonical URLs, sitemaps, redirects, Core Web Vitals, structured data, and technical accessibility.",
  },
  {
    title: "On-Page SEO",
    description:
      "Optimize titles, headings, page structure, content, internal links, images, and metadata around a clear search intent.",
  },
  {
    title: "Keyword Research",
    description:
      "Understand the language people use, evaluate search intent, group related queries, and map topics to the right pages.",
  },
  {
    title: "Content Optimization",
    description:
      "Create useful, accurate, well-structured content that directly serves the reader and supports broader topical depth.",
  },
  {
    title: "Internal Linking",
    description:
      "Connect related pages using descriptive links so users and search engines can understand site relationships and important content.",
  },
  {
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
      "Search systems process page content, HTML, scripts, resources, and layout.",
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
      "Search systems evaluate relevance, usefulness, context, and many other signals for a query.",
  },
];

const onPageChecks = [
  "Write a descriptive, intent-matched page title.",
  "Use one clear H1 with logical H2 and H3 headings.",
  "Answer the primary search need early in the page.",
  "Use descriptive and relevant internal links.",
  "Optimize useful images, alt text, and surrounding context.",
  "Review metadata for clarity and search-result appeal.",
];

const technicalChecks = [
  "Crawlability and robots.txt",
  "Indexability and robots directives",
  "XML sitemaps",
  "Canonical URLs",
  "Redirects and HTTP status codes",
  "Internal linking and crawl depth",
  "JavaScript rendering",
  "Mobile usability",
  "Core Web Vitals",
  "Structured data",
  "HTTPS and security",
  "Duplicate content",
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

export default function SeoPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Search Engine Optimization: A Practical SEO Guide",
    headline: "Search Engine Optimization: A Practical SEO Guide",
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

      <PageHero
        eyebrow="SEO"
        title="Search Engine Optimization: A Practical SEO Guide"
        subtitle="Technical. On-page. Content. Internal linking. Authority signals."
        description="Learn how SEO works across crawling, indexing, keyword research, search intent, technical SEO, on-page optimization, internal linking, content, authority, and measurement."
        actions={
          <>
            <Link
              href="/guides/technical-seo"
              className="inline-flex rounded-full bg-lime-300 px-5 py-3 text-sm font-medium text-[#111111] transition hover:bg-lime-200"
            >
              Read the technical SEO guide
            </Link>

            <Link
              href="/guides"
              className="inline-flex rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-[#f4efe8] transition hover:border-lime-400/60 hover:text-lime-300"
            >
              Explore guides
            </Link>
          </>
        }
      />

      {/* What is SEO */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <p className="eyebrow">SEO fundamentals</p>

          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">
            What is SEO?
          </h2>

          <p className="mt-5 text-base leading-8 text-zinc-300">
            Search Engine Optimization, or SEO, is the process of improving a
            website so relevant pages can be discovered, understood, indexed,
            and surfaced for useful search queries.
          </p>

          <p className="mt-4 text-base leading-8 text-zinc-300">
            Effective SEO combines technical accessibility, search intent,
            useful content, internal linking, page experience, and authority
            signals. The goal is not simply to rank for more keywords, but to
            help the right pages appear for the right searches.
          </p>
        </div>
      </section>

      {/* How search works */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="How search works"
          title="SEO begins with discovery, crawling, rendering, indexing, and ranking"
          description="A page cannot compete in search if search engines cannot first find, access, understand, and index it."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {searchProcess.map((item) => (
            <article key={item.title} className="premium-card p-5">
              <span className="card-index">{item.number}</span>

              <h3 className="mt-3 text-lg font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Core SEO disciplines */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Core disciplines"
          title="A sustainable SEO strategy balances discovery, trust, and experience"
          description="Strong SEO connects technical quality, useful content, search intent, internal structure, authority, and measurement into one system."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {seoPrinciples.map((item, index) => (
            <article
              key={item.title}
              className="rounded-2xl border border-white/10 bg-[#111214] p-5"
            >
              <span className="card-index">0{index + 1}</span>

              <h3 className="mt-3 text-xl font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-zinc-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Keyword research and search intent */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Keyword strategy"
          title="Start with search intent, not keyword volume alone"
          description="Keyword research works best when queries are grouped by the user problem they represent and mapped to a page that can genuinely satisfy that intent."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <article className="premium-card p-6">
            <p className="eyebrow">Research</p>

            <h3 className="mt-3 text-xl font-semibold text-white">
              Keyword Research
            </h3>

            <p className="mt-3 leading-7 text-zinc-400">
              Identify relevant search terms, long-tail queries, competitor
              opportunities, business value, and topic relationships before
              deciding what content to create.
            </p>

            <Link
              href="/guides/keyword-research"
              className="card-link mt-5"
            >
              Read the keyword research guide{" "}
              <span aria-hidden="true">→</span>
            </Link>
          </article>

          <article className="premium-card p-6">
            <p className="eyebrow">Intent</p>

            <h3 className="mt-3 text-xl font-semibold text-white">
              Search Intent
            </h3>

            <p className="mt-3 leading-7 text-zinc-400">
              Determine whether someone wants to learn, navigate, compare, or
              take action, then match the page format and content depth to that
              need.
            </p>

            <Link
              href="/guides/search-intent"
              className="card-link mt-5"
            >
              Read the search intent guide{" "}
              <span aria-hidden="true">→</span>
            </Link>
          </article>
        </div>
      </section>

      {/* On-page SEO */}
      <section
        id="on-page-seo"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 sm:px-6 lg:px-8"
      >
        <SectionIntro
          eyebrow="On-page SEO"
          title="Make every page easy to understand"
          description="Strong on-page SEO aligns the title, headings, content, internal links, images, and metadata with one clear search intent."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {onPageChecks.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-[#111214] p-5 text-zinc-300"
            >
              {item}
            </div>
          ))}
        </div>

        <Link href="/guides/on-page-seo" className="card-link mt-6">
          Read the complete on-page SEO guide{" "}
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      {/* Technical SEO */}
      <section
        id="technical-seo"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 sm:px-6 lg:px-8"
      >
        <SectionIntro
          eyebrow="Technical SEO"
          title="Make important pages accessible, indexable, and reliable"
          description="Technical SEO removes barriers that can prevent search engines from discovering, crawling, rendering, or correctly indexing important pages."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {technicalChecks.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-[#111214] p-5 text-zinc-300"
            >
              {item}
            </div>
          ))}
        </div>

        <Link href="/guides/technical-seo" className="card-link mt-6">
          Read the complete Technical SEO guide{" "}
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      {/* Internal linking */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Internal linking"
          title="Connect related pages into a clear topic structure"
          description="Internal links help users discover related information and help search engines understand relationships between important pages."
        />

        <div className="premium-card max-w-4xl p-6">
          <p className="leading-8 text-zinc-300">
            Use descriptive anchor text rather than generic phrases such as
            “click here.” Important hub pages should link to pillar and
            supporting content, while supporting pages should link back to the
            most relevant parent topic.
          </p>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-5 text-sm leading-7 text-zinc-400">
            Hub → Pillar Guide → Supporting Guide → Link Back Upward
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/guides/technical-seo"
              className="card-link"
            >
              Technical SEO guide{" "}
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/guides/on-page-seo"
              className="card-link"
            >
              On-page SEO guide{" "}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Off-page and local SEO */}
      <section
        id="off-page-seo"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 sm:px-6 lg:px-8"
      >
        <SectionIntro
          eyebrow="Authority and relevance"
          title="SEO also extends beyond your own pages"
          description="Relevant mentions, trusted references, accurate business information, and genuine authority can strengthen how a website is understood beyond its own content."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-white/10 bg-[#111214] p-6">
            <p className="eyebrow">Off-Page SEO</p>

            <h3 className="mt-3 text-2xl font-semibold text-white">
              Earn trust beyond your pages.
            </h3>

            <p className="mt-3 leading-7 text-zinc-400">
              Off-page SEO builds reputation and authority outside your own
              website. Common approaches include earning relevant backlinks,
              digital PR, original research, partnerships, useful resources,
              and legitimate mentions from other websites.
            </p>
          </article>

          <article
            id="local-seo"
            className="scroll-mt-28 rounded-3xl border border-white/10 bg-[#111214] p-6"
          >
            <p className="eyebrow">Local SEO</p>

            <h3 className="mt-3 text-2xl font-semibold text-white">
              Make local information dependable.
            </h3>

            <p className="mt-3 leading-7 text-zinc-400">
              Local SEO improves visibility for location-based searches. Keep
              business names, addresses, contact information, service areas,
              local pages, and supported business profiles accurate and
              consistent.
            </p>
          </article>
        </div>
      </section>

      {/* SEO measurement */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="SEO measurement"
          title="Measure what changed before deciding what worked"
          description="SEO performance should be evaluated using search visibility, traffic quality, indexing, and meaningful user outcomes rather than relying on one metric."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <article className="premium-card p-6">
            <p className="eyebrow">Search performance</p>

            <h3 className="mt-3 text-xl font-semibold text-white">
              Google Search Console
            </h3>

            <p className="mt-3 leading-7 text-zinc-400">
              Search Console helps show how a site appears and performs in
              Google Search.
            </p>

            <ul className="mt-5 space-y-2 text-zinc-400">
              <li>• Impressions</li>
              <li>• Clicks</li>
              <li>• CTR</li>
              <li>• Average position</li>
              <li>• Search queries</li>
              <li>• Landing pages</li>
              <li>• Indexing status</li>
            </ul>
          </article>

          <article className="premium-card p-6">
            <p className="eyebrow">Site behavior</p>

            <h3 className="mt-3 text-xl font-semibold text-white">
              Google Analytics
            </h3>

            <p className="mt-3 leading-7 text-zinc-400">
              Analytics helps explain what users do after arriving on the
              website.
            </p>

            <ul className="mt-5 space-y-2 text-zinc-400">
              <li>• Users and sessions</li>
              <li>• Landing pages</li>
              <li>• Engagement</li>
              <li>• Events</li>
              <li>• Key actions and conversions</li>
              <li>• Source and medium</li>
            </ul>
          </article>
        </div>

        <div className="mt-6 max-w-4xl rounded-2xl border border-white/10 bg-[#111214] p-5">
          <p className="text-sm leading-7 text-zinc-300">
            <strong className="text-white">
              A useful distinction:
            </strong>{" "}
            Search Console shows how people found the site through Google
            Search, while Analytics helps explain what they did after landing.
          </p>
        </div>
      </section>

      {/* Common mistakes */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Common SEO mistakes"
          title="SEO problems are often caused by the wrong diagnosis"
          description="Avoid optimizing blindly. First determine whether the problem is technical, relevance-related, competitive, content-related, or caused by changing demand."
        />

        <ul className="grid gap-4 md:grid-cols-2">
          {seoMistakes.map((item) => (
            <li
              key={item}
              className="rounded-2xl border border-white/10 bg-[#111214] p-5 text-zinc-400"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Practical audit flow */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="SEO workflow"
          title="Diagnose before fixing"
          description="A repeatable SEO workflow makes it easier to separate technical problems from intent, content, competitive, and measurement issues."
        />

        <div className="premium-card max-w-5xl p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["01", "Keyword", "What query or topic matters?"],
              ["02", "Intent", "What does the searcher actually need?"],
              ["03", "SERP", "What formats and competitors are visible?"],
              ["04", "Page", "Does our page satisfy the need clearly?"],
              ["05", "Measure", "What changed after optimization?"],
            ].map(([number, title, description]) => (
              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-black/25 p-4"
              >
                <span className="card-index">{number}</span>
                <h3 className="mt-3 font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Existing reusable SEO topic guide */}
      <TopicGuide topic="seo" />
    </>
  );
}