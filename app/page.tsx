import Link from "next/link";
import { guideArticles } from "@/lib/guides";
import { homepageTopicHubs, optimizationExamples } from "@/lib/site";

function Arrow() {
  return <span aria-hidden="true" className="arrow-shift">→</span>;
}

export default function Home() {
  const featuredGuide = guideArticles.find(
    (guide) => guide.slug === "answer-engine-optimization",
  );

  if (!featuredGuide) {
    throw new Error("The featured AEO guide is missing from the guide data.");
  }

  const latestGuides = guideArticles
    .filter((guide) => guide.slug !== featuredGuide.slug)
    .slice(0, 3);

  return (
    <div className="homepage-shell relative isolate overflow-hidden">
      <section className="hero-section neo-hero home-hero-section mx-auto flex max-w-7xl flex-col justify-center px-5 sm:px-8 lg:px-12">
        <div className="neo-hero-copy">
          <p className="eyebrow neo-hero-eyebrow mb-4">Practical Digital Optimization</p>
          <h1 className="hero-title max-w-6xl text-[clamp(3.5rem,10vw,8.5rem)] font-semibold leading-[0.96] tracking-[-0.075em]">
            <span className="block hero-display">OPTIMIZE EVERYTHING</span>
            <span className="block hero-display">DIGITAL.</span>
          </h1>

          <p className="neo-hero-subtitle mt-7 text-xl font-medium tracking-[-0.03em] text-zinc-300 sm:text-2xl">
            SEO. AI Search. ASO. Content. CRO. UX. Performance.
          </p>

          <p className="neo-hero-description mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            GrowthWithAI is a practical publication covering modern search, AI discovery, content, app visibility, performance, UX, and digital optimization.
          </p>

          <div className="neo-hero-actions mt-9 flex flex-wrap gap-4">
            <Link href="/guides" className="button-primary">Explore Guides <Arrow /></Link>
            <Link href="#topic-hubs" className="button-secondary">Browse Topics <Arrow /></Link>
          </div>
        </div>
      </section>

      <section id="topic-hubs" className="section-wrap home-topics-section">
        <div className="section-heading">
          <p className="eyebrow">Explore the essentials</p>
          <h2>Six ways to get started.</h2>
        </div>
        <div className="home-topic-grid">
          {homepageTopicHubs.map((topic) => (
            <article className="premium-card home-topic-card" key={topic.title}>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
              <div className="home-topic-links">
                {topic.links.map((link) => (
                  <Link href={link.href} key={link.href}>
                    {link.label} <Arrow />
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="featured-guide" className="section-wrap home-featured-section">
        <Link href={`/guides/${featuredGuide.slug}`} className="featured-guide premium-card home-featured-guide">
          <div className="featured-copy">
            <p className="eyebrow">Featured guide · {featuredGuide.category}</p>
            <h2>{featuredGuide.title}</h2>
            <p>{featuredGuide.description}</p>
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

      <section id="latest-guides" className="section-wrap home-latest-section">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Latest articles</p>
            <h2>Practical ideas, clearly explained.</h2>
          </div>
          <Link href="/guides" className="text-link">View all guides <Arrow /></Link>
        </div>
        <div className="guide-grid home-guide-grid">
          {latestGuides.map((guide) => (
            <article className="premium-card guide-card" key={guide.slug}>
              <span className="guide-number">{guide.category}</span>
              <h3>{guide.title}</h3>
              <p>{guide.description}</p>
              <div className="guide-card-bottom">
                <span>{guide.readingTime}</span>
                <Link href={`/guides/${guide.slug}`}>Read guide <Arrow /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="examples" className="section-wrap home-examples-section">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Optimization in practice</p>
            <h2>Small edits. Clearer experiences.</h2>
          </div>
          <Link href="/examples" className="text-link">View all examples <Arrow /></Link>
        </div>
        <p className="home-examples-note">
          Educational before-and-after examples, not measured case studies or performance claims.
        </p>
        <div className="example-grid home-example-grid">
          {optimizationExamples.slice(0, 3).map((example) => (
            <article key={example.type} className="premium-card example-card">
              <span className="example-type">{example.type}</span>
              <p className="example-before"><span>Before</span>{example.before}</p>
              <p className="example-after"><span>After</span>{example.after}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section-wrap about-section home-about-section">
        <div>
          <p className="eyebrow">About GrowthWithAI</p>
          <h2>Practical learning for better digital decisions.</h2>
        </div>
        <div>
          <p>
            GrowthWithAI is an independent digital optimization publication covering SEO, AI Search, ASO, content, performance, CRO and UX through practical guides and educational examples.
          </p>
          <Link href="/about" className="text-link">About GrowthWithAI <Arrow /></Link>
        </div>
      </section>
    </div>
  );
}
