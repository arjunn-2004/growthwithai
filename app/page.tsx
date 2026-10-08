import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { guideList, optimizationCategories, optimizationExamples, siteConfig, toolIdeas } from "@/lib/site";

function Arrow() {
  return <span aria-hidden="true" className="arrow-shift">→</span>;
}

export default function Home() {
  const latestGuides = guideList.slice(0, 4);

  return (
    <div className="homepage-shell relative isolate overflow-hidden">
      <div aria-hidden="true" className="homepage-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px]" />
      <section className="hero-section mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col justify-center px-5 py-20 sm:px-8 lg:px-12">
        <p className="eyebrow mb-7">SEO · AI SEARCH · ASO · CRO · PERFORMANCE</p>
        <h1 className="hero-title max-w-6xl font-manrope text-[clamp(3.5rem,10vw,8.5rem)] font-semibold leading-[0.96] tracking-[-0.075em]">
          <span className="block hero-display">Optimize Everything{" "}</span>
          <span className="block text-gradient-blue hero-display">Digital.</span>
        </h1>
        <p className="mt-7 font-manrope text-xl font-medium tracking-[-0.03em] text-zinc-300 sm:text-2xl">
          Search. Apps. Content. Performance.
        </p>
        <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
          {siteConfig.description}
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link href="/guides" className="button-primary">Explore Guides <Arrow /></Link>
          <Link href="/seo" className="button-secondary">Browse Topics <Arrow /></Link>
        </div>
        <div className="mt-16 grid max-w-4xl gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-3">
          {[
            ["Learn", "In-depth articles and practical guides for digital optimization."],
            ["Explore", "Seven topic hubs with clear explanations and related reading."],
            ["Apply", "Educational examples to help connect concepts to real pages."],
          ].map(([title, description]) => (
            <div key={title} className="bg-[#09090b]/95 p-5 sm:p-6">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <ScrollReveal>
        <section id="optimization-categories" className="section-wrap">
          <div className="section-heading">
            <p className="eyebrow">Optimization, in context</p>
            <h2>Seven disciplines. One clearer digital experience.</h2>
            <p>Start with the area closest to your challenge. Each topic connects practical fundamentals with useful next steps.</p>
          </div>
          <div className="category-grid">
            {optimizationCategories.map((category, index) => (
              <Link className="premium-card category-card" href={category.href} key={category.title}>
                <span className="card-index">0{index + 1}</span>
                <h3>{category.title}</h3>
                <p className="category-label">{category.description}</p>
                <p className="category-detail">{category.detail}</p>
                <span className="card-link">Explore topic <Arrow /></span>
              </Link>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="featured-guide" className="section-wrap">
          <Link href="/guides/answer-engine-optimization" className="featured-guide premium-card">
            <div className="featured-copy">
              <p className="eyebrow">Featured guide · AI Search</p>
              <h2>Answer Engine Optimization (AEO): A Practical Beginner&apos;s Guide</h2>
              <p>Learn how AEO differs from traditional SEO, how answer engines work, and how to structure clear, useful content for modern search and AI-powered discovery.</p>
              <span className="button-primary mt-6">Read guide <Arrow /></span>
            </div>
            <div aria-hidden="true" className="featured-art">
              <span className="featured-orbit orbit-one" />
              <span className="featured-orbit orbit-two" />
              <span className="featured-mark">A<span>/</span>EO</span>
              <span className="featured-caption">Clear answers.<br />Useful context.</span>
            </div>
          </Link>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="topics" className="section-wrap">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Explore by topic</p>
              <h2>Find the right place to begin.</h2>
            </div>
            <p>Each topic hub explains the fundamentals, offers a practical workflow and points to related articles.</p>
          </div>
          <div className="topic-strip">
            {optimizationCategories.map((category) => (
              <Link key={category.title} href={category.href} className="topic-pill">{category.title} <Arrow /></Link>
            ))}
            <Link href="/guides/keyword-research" className="topic-pill">Keyword Research <Arrow /></Link>
            <Link href="/guides/search-intent" className="topic-pill">Search Intent <Arrow /></Link>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="latest-guides" className="section-wrap">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Latest guides</p>
              <h2>Useful knowledge, without the noise.</h2>
            </div>
            <Link href="/guides" className="text-link">All guides <Arrow /></Link>
          </div>
          <div className="guide-grid">
            {latestGuides.map((guide, index) => (
              <article className="premium-card guide-card" key={guide.slug}>
                <span className="guide-number">0{index + 1} / {guide.category}</span>
                <h3>{guide.title}</h3>
                <p>{guide.summary}</p>
                <div className="guide-card-bottom">
                  <span>{guide.readingTime}</span>
                  <Link href={`/guides/${guide.slug}`} aria-label={`Read ${guide.title}`}>Read guide <Arrow /></Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="examples" className="section-wrap">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Optimization in practice</p>
              <h2>Small edits. Clearer experiences.</h2>
            </div>
            <p>Educational before-and-after examples only. These are not measured case studies or claims of performance improvement.</p>
          </div>
          <div className="example-grid">
            {optimizationExamples.map((example) => (
              <article key={example.type} className="premium-card example-card">
                <span className="example-type">{example.type}</span>
                <p className="example-before"><span>Before</span>{example.before}</p>
                <p className="example-after"><span>After</span>{example.after}</p>
              </article>
            ))}
          </div>
          <div className="mt-7"><Link href="/examples" className="text-link">Explore more examples <Arrow /></Link></div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="newsletter" className="section-wrap newsletter-section">
          <div>
            <p className="eyebrow">Newsletter</p>
            <h2>Thoughtful notes, when there is something useful to share.</h2>
            <p>We do not have a newsletter signup service yet. Get in touch if you would like to hear when one is available.</p>
          </div>
          <a className="button-secondary" href={`mailto:${siteConfig.email}?subject=GrowthWithAI%20newsletter`}>Email us <Arrow /></a>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="about" className="section-wrap about-section">
          <p className="eyebrow">About GrowthWithAI</p>
          <h2>Clear, useful information for better digital decisions.</h2>
          <p>GrowthWithAI is an independent digital optimization publication. Explore detailed topic hubs, practical guides and educational examples across search, apps, content, performance, user experience and conversion.</p>
          <Link href="/about" className="text-link">More about us <Arrow /></Link>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="tools-coming-soon" className="section-wrap">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">Tools · Coming soon</p>
              <h2>Seven practical tools are in development.</h2>
            </div>
            <Link href="/tools" className="text-link">See planned tools <Arrow /></Link>
          </div>
          <div className="tool-grid">
            {toolIdeas.map((tool) => (
              <Link key={tool.title} href="/tools" className="premium-card tool-card">
                <span className="tool-state">Coming soon</span>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
                <span className="card-link">Coming soon</span>
              </Link>
            ))}
          </div>
          <Link href="/labs" className="premium-card mt-6 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <span>
              <span className="tool-state">Coming soon</span>
              <span className="mt-3 block text-lg font-semibold text-white">GrowthWithAI Labs</span>
              <span className="mt-1 block text-sm text-zinc-400">Transparent experiments will be shared when the Labs are ready.</span>
            </span>
            <span className="card-link shrink-0">Labs update <Arrow /></span>
          </Link>
        </section>
      </ScrollReveal>
    </div>
  );
}
