export const siteConfig = {
  name: "GrowthWithAI",
  tagline: "SEO, Search & Content Optimization.",
  description:
    "Practical guides for mastering SEO, AI Search, ASO, content, CRO, UX and web performance — built for better visibility and smarter digital growth.",
  url: "https://growthwithai.pages.dev",
  email: "hello@growthwithai.com",
  defaultImage: "/og-image.png",
};

export const navigation = [
  { href: "/guides", label: "Guides" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
];

export const exploreGroups = [
  {
    title: "Search",
    links: [
      { href: "/seo/", label: "SEO" },
      { href: "/seo/technical-seo/", label: "Technical SEO" },
      { href: "/seo/on-page-seo/", label: "On-Page SEO" },
      { href: "/seo/off-page-seo/", label: "Off-Page SEO" },
      { href: "/seo/local-seo/", label: "Local SEO" },
      { href: "/seo/keyword-research/", label: "Keyword Research" },
    ],
  },
  {
    title: "AI Search",
    links: [
      { href: "/ai-search", label: "AEO" },
      { href: "/ai-search", label: "GEO" },
      { href: "/ai-search", label: "LLM Visibility" },
    ],
  },
  {
    title: "More Topics",
    links: [
      { href: "/aso", label: "ASO" },
      { href: "/content", label: "Content Optimization" },
      { href: "/performance", label: "Performance Optimization" },
      { href: "/cro", label: "CRO" },
      { href: "/ux", label: "UX" },
    ],
  },
];

export const optimizationCategories = [
  { title: "SEO", description: "Search engine optimization", href: "/seo", detail: "Build a strong foundation with technical SEO, on-page improvements and clear site structure." },
  { title: "AEO", description: "Answer engine optimization", href: "/ai-search", detail: "Make useful, well-supported answers easier for answer engines to understand and surface." },
  { title: "GEO", description: "Generative engine optimization", href: "/ai-search", detail: "Improve how your expertise is understood and represented in generative search." },
  { title: "Content Optimization", description: "Helpful, search-ready content", href: "/content", detail: "Create clear, relevant content that meets search intent and answers real questions." },
  { title: "Keyword Research", description: "Search terms and intent", href: "/seo/keyword-research", detail: "Discover the language people use and turn it into a focused content plan." },
  { title: "Performance Optimization", description: "Speed and Core Web Vitals", href: "/performance", detail: "Improve loading, responsiveness and visual stability as part of technical SEO." },
  { title: "Technical SEO", description: "Crawlability and indexation", href: "/seo/technical-seo", detail: "Help search engines crawl, understand and index the important pages on your site." },
];

export const homepageTopicHubs = [
  {
    title: "SEO",
    description: "Technical SEO, on-page optimization, keyword research and search intent.",
    links: [{ href: "/seo", label: "Explore SEO" }],
  },
  {
    title: "AI Search",
    description: "AEO, GEO, LLM visibility and answer-focused content.",
    links: [{ href: "/ai-search", label: "Explore AI Search" }],
  },
  {
    title: "ASO",
    description: "App discovery, store listings, keyword strategy and conversion.",
    links: [{ href: "/aso", label: "Explore ASO" }],
  },
  {
    title: "Content",
    description: "Search intent, content optimization, topical structure and useful information.",
    links: [{ href: "/content", label: "Explore Content" }],
  },
  {
    title: "Performance",
    description: "Core Web Vitals, speed, responsiveness and technical quality.",
    links: [{ href: "/performance", label: "Explore Performance" }],
  },
  {
    title: "CRO & UX",
    description: "Conversion, usability, friction reduction and digital experience.",
    links: [
      { href: "/cro", label: "Explore CRO" },
      { href: "/ux", label: "Explore UX" },
    ],
  },
];

export const toolIdeas = [
  { title: "SERP Preview", description: "Preview how a page title, URL and description could appear in a search listing." },
  { title: "UTM Builder", description: "Prepare campaign URLs with consistent source, medium and campaign labels." },
  { title: "Robots Meta Generator", description: "Explore indexing directives and the corresponding robots meta tag." },
  { title: "SEO Checklist", description: "Review technical and on-page essentials during a page quality check." },
  { title: "AEO Readiness Checklist", description: "Review answer clarity, supporting context and source quality in your content." },
  { title: "Meta Title Checker", description: "Assess title clarity, relevance and length before publishing." },
  { title: "Website Optimization Checklist", description: "Organize a broader review of content, experience and technical foundations." },
];

export type Guide = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  readingTime: string;
  difficulty: string;
};

export const guideList: Guide[] = [
  {
    slug: "answer-engine-optimization",
    title: "Answer Engine Optimization (AEO): A Practical Beginner's Guide",
    summary:
      "Learn what Answer Engine Optimization is, how it differs from SEO, how answer engines work, and practical ways to improve content for AI-powered search.",
    category: "AI Search",
    readingTime: "9 min read",
    difficulty: "Beginner",
  },
  {
    slug: "aeo-vs-seo",
    title: "AEO vs SEO: What Is the Difference?",
    summary: "Compare answer engine optimization with search engine optimization, where the approaches overlap, and how to plan for both.",
    category: "AI Search",
    readingTime: "5 min read",
    difficulty: "Beginner",
  },
  {
    slug: "how-to-do-answer-engine-optimization",
    title: "How to Do Answer Engine Optimization",
    summary: "A practical workflow for finding real questions, improving answer clarity, building useful context and reviewing your work.",
    category: "AI Search",
    readingTime: "7 min read",
    difficulty: "Beginner",
  },
  {
    slug: "answer-engine-optimization-examples",
    title: "Answer Engine Optimization Examples",
    summary: "Educational examples of answer-first structure, helpful comparisons and transparent supporting evidence.",
    category: "AI Search",
    readingTime: "5 min read",
    difficulty: "Beginner",
  },
  {
    slug: "keyword-research",
    title: "Keyword Research: A Practical Starting Point",
    summary: "Turn audience questions and search language into a focused, intent-led content plan.",
    category: "SEO",
    readingTime: "5 min read",
    difficulty: "Beginner",
  },
  {
    slug: "search-intent",
    title: "Search Intent: Match a Page to the Need Behind a Query",
    summary: "Recognize informational, navigational and action-oriented intent, then choose a page format that serves it.",
    category: "SEO",
    readingTime: "5 min read",
    difficulty: "Beginner",
  },
  {
    slug: "on-page-seo",
    title: "On-Page SEO: A Clear, Useful Checklist",
    summary: "Improve page titles, headings, content structure, links and image context with people-first on-page practices.",
    category: "SEO",
    readingTime: "5 min read",
    difficulty: "Beginner",
  },
  {
    slug: "technical-seo",
    title: "Technical SEO: The Essential Foundations",
    summary: "Understand crawling, indexing, canonical URLs, sitemaps and performance checks before expanding a site.",
    category: "SEO",
    readingTime: "6 min read",
    difficulty: "Beginner",
  },
];

export const exampleList = [
  { slug: "serp-preview-pattern", title: "SERP Preview Pattern", summary: "Preview your page title, meta description and URL on desktop and mobile. Compare before-and-after drafts and learn how to write clearer search snippets." },
  { slug: "answer-snippet-structure", title: "Answer Snippet Structure", summary: "Learn how to structure an answer with a direct response, helpful context and clear supporting details that make content easier to read and understand." },
  { slug: "landing-page-ux-audit", title: "Landing Page UX Audit", summary: "Learn what to review in a landing page UX audit, including headline clarity, calls to action, trust signals, visual hierarchy and common friction points." },
];

export const optimizationExamples = [
  { before: "The Best SEO Guide", after: "SEO Basics: A Practical Guide to Search Visibility", type: "Weak title → improved title" },
  { before: "We help your website get more traffic and grow online with the best tips.", after: "Learn practical SEO fundamentals, technical checks and on-page improvements for a more useful site.", type: "Weak meta description → improved meta description" },
  { before: "H1: Welcome · H2: Learn more · H2: What we do", after: "H1: Technical SEO checklist · H2: Check crawl access · H2: Review indexing signals", type: "Poor H1/H2 structure → improved structure" },
  { before: "Click here", after: "Read the technical SEO checklist", type: "Generic anchor → descriptive internal link" },
  { before: "IMG_2048.jpg · alt=\"image\"", after: "descriptive-file-name.webp · alt=\"Example of a clear page heading\"", type: "Unoptimized image → optimized image" },
  { before: "Submit", after: "Get the free SEO checklist", type: "Generic CTA → clearer CTA" },
];

export const resourceList = [
  { title: "SEO foundations", summary: "Start with technical access, on-page clarity, useful content and internal links.", href: "/seo" },
  { title: "AEO guide cluster", summary: "Read the AEO introduction, comparison, practical workflow and examples.", href: "/guides/answer-engine-optimization" },
  { title: "App Store Optimization", summary: "Understand app discovery, listing quality and how store messaging supports user decisions.", href: "/aso" },
  { title: "User experience", summary: "Explore practical ways to make digital journeys more accessible, clear and useful.", href: "/ux" },
  { title: "Optimization in practice", summary: "Explore clearly labeled educational examples of common page improvements.", href: "/examples" },
];

export function makeMetadata(title: string, description: string, path = "/") {
  const canonicalPath = path === "/" ? "" : `${path.replace(/\/+$/, "")}/`;
  const canonical = `${siteConfig.url}${canonicalPath}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "website" as const,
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
      card: "summary_large_image" as const,
      title,
      description,
    },
  };
}
