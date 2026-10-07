export const siteConfig = {
  name: "GrowthWithAI",
  tagline: "Optimize Everything Digital.",
  description:
    "Practical articles and in-depth guides on search, apps, content, user experience, performance and conversion.",
  url: "https://growthwithai.com",
  email: "hello@growthwithai.com",
  defaultImage: "/og-image.svg",
};

export const navigation = [
  { href: "/guides", label: "Guides" },
  { href: "/tools", label: "Tools (soon)" },
  { href: "/labs", label: "Labs (soon)" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
];

export const exploreGroups = [
  {
    title: "Search",
    links: [
      { href: "/seo", label: "SEO" },
      { href: "/seo#technical-seo", label: "Technical SEO" },
      { href: "/guides/on-page-seo", label: "On-Page SEO" },
      { href: "/seo#off-page-seo", label: "Off-Page SEO" },
      { href: "/seo#local-seo", label: "Local SEO" },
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
    title: "Optimization",
    links: [
      { href: "/aso", label: "ASO" },
      { href: "/performance", label: "Performance" },
      { href: "/cro", label: "CRO" },
      { href: "/ux", label: "UX" },
      { href: "/content", label: "Content" },
    ],
  },
];

export const optimizationCategories = [
  { title: "SEO", description: "Search visibility", href: "/seo", detail: "Technical foundations, useful content and sound information architecture." },
  { title: "AI Search", description: "Answer visibility", href: "/ai-search", detail: "Answer Engine Optimization, generative search and clear, citable content." },
  { title: "ASO", description: "App visibility", href: "/aso", detail: "App store discovery, listing clarity and a stronger match to user intent." },
  { title: "Performance", description: "Speed and Core Web Vitals", href: "/performance", detail: "Practical ways to improve loading, responsiveness and visual stability." },
  { title: "UX", description: "User experience", href: "/ux", detail: "Make digital journeys more accessible, understandable and useful." },
  { title: "CRO", description: "Conversion optimization", href: "/cro", detail: "Align page intent, messaging and actions without adding friction." },
  { title: "Content", description: "Content quality and relevance", href: "/content", detail: "Create distinct, well-structured content that meets a real need." },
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
    summary: "Learn how AEO differs from traditional SEO, how answer engines work, and how to structure clear, useful content for modern search and AI-powered discovery.",
    category: "AI Search",
    readingTime: "6 min read",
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
  { slug: "serp-preview-pattern", title: "SERP Preview Pattern", summary: "A title and description rewrite that makes a page topic and purpose easier to understand." },
  { slug: "answer-snippet-structure", title: "Answer Snippet Structure", summary: "A direct answer followed by context, steps and supporting detail." },
  { slug: "landing-page-ux-audit", title: "Landing Page UX Audit", summary: "A practical review of page clarity, primary actions and common friction points." },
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
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
    },
  };
}
