export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type GuideArticle = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  sections: GuideSection[];
  related: string[];
  references: { label: string; href: string }[];
};

const aeoReferences = [
  { label: "Google Search Central: Creating helpful, reliable, people-first content", href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
  { label: "Google Search Central: Understand how structured data works", href: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" },
  { label: "Google Search Central: AI features and your website", href: "https://developers.google.com/search/docs/appearance/ai-features" },
];

export const guideArticles: GuideArticle[] = [
  {
    slug: "answer-engine-optimization",
    title: "Answer Engine Optimization (AEO): A Practical Beginner's Guide",
    metaTitle: "Answer Engine Optimization (AEO): A Beginner's Guide",
    description: "Learn how AEO differs from traditional SEO, how answer engines work, and how to structure clear, useful content for modern search and AI-powered discovery.",
    category: "AI Search",
    publishedAt: "2026-10-07",
    updatedAt: "2026-10-07",
    readingTime: "6 min read",
    sections: [
      {
        heading: "What answer engine optimization means",
        paragraphs: [
          "Answer Engine Optimization (AEO) is the practice of making a page useful and understandable when people ask a question and receive a direct answer. That answer may appear in a conventional search feature, a voice interface or an AI-assisted search experience. The phrase is used in different ways, so treat it as a useful description of work—not a guarantee of placement in any product.",
          "At its core, AEO is not a trick for bypassing search fundamentals. It is a reminder to make the answer easy to find, explain the context around it and support important claims. A page still needs to serve a real audience and be accessible to the systems that may discover it.",
        ],
      },
      {
        heading: "How AEO relates to SEO",
        paragraphs: [
          "SEO helps people discover pages through search. AEO puts extra emphasis on whether a page clearly resolves a specific question and whether its answer can be understood in context. The practices overlap: crawlable pages, descriptive headings, useful internal links and trustworthy information help both.",
          "No markup, heading formula or writing style guarantees that an answer engine will cite a page. Search systems choose what to show, and their interfaces and selection methods change. Plan for usefulness and clarity rather than promising a particular citation or ranking.",
        ],
      },
      {
        heading: "Build a useful answer-first page",
        paragraphs: [
          "Start with one audience and one genuine question. Put a concise answer near the section that asks that question, then expand with definitions, steps, examples, limitations and sources. A short answer without context can be ambiguous; a long introduction that hides the answer can be difficult to use.",
        ],
        bullets: [
          "Use a specific heading that describes the question or task.",
          "Answer it directly in plain language, then explain important qualifications.",
          "Use lists for steps or criteria when they make a process easier to follow.",
          "Link to primary sources for claims that need evidence.",
          "Add relevant internal links so readers can continue into related topics.",
        ],
      },
      {
        heading: "Review quality and keep learning",
        paragraphs: [
          "Read the page as a person who has not seen your site before. Can they tell what the answer applies to, what to do next and where a factual claim came from? Check the page on mobile, confirm that headings communicate a coherent outline and make sure the page offers more than a generic summary.",
          "Track the evidence available to you, such as search queries, referral patterns, reader feedback or changes to a page's performance. Separate observations from interpretations, document the date and source, and avoid attributing a change to one edit without a suitable comparison. Use the companion guides below for deeper steps and examples.",
        ],
      },
    ],
    related: ["aeo-vs-seo", "how-to-do-answer-engine-optimization", "answer-engine-optimization-examples"],
    references: aeoReferences,
  },
  {
    slug: "aeo-vs-seo",
    title: "AEO vs SEO: What Is the Difference?",
    metaTitle: "AEO vs SEO: Differences, Overlap and Practical Priorities",
    description: "Compare answer engine optimization with search engine optimization, where the approaches overlap, and how to plan for both.",
    category: "AI Search",
    publishedAt: "2026-10-07",
    updatedAt: "2026-10-07",
    readingTime: "5 min read",
    sections: [
      {
        heading: "Different emphasis, shared foundation",
        paragraphs: [
          "Search engine optimization (SEO) is the broad work of helping relevant pages become discoverable and useful in search. Answer Engine Optimization (AEO) emphasizes making information clear and directly useful when an interface presents an answer to a question. These labels are not universally standardized, and in practice the work often overlaps.",
          "A page that loads reliably, addresses its subject in depth and organizes information clearly is a stronger foundation for both. AEO does not replace SEO, and SEO does not guarantee that a page will appear as a direct answer.",
        ],
      },
      {
        heading: "What differs in the work",
        paragraphs: [
          "Traditional SEO planning often spans site architecture, crawl and index behavior, query demand, links and page quality. AEO work usually zooms in on explicit questions, concise explanations, clear entities and evidence that supports an answer. Neither discipline is limited to one ranking factor or one search product.",
        ],
        bullets: [
          "SEO: Can the intended audience find, access and understand this page?",
          "AEO: Does the page clearly answer a specific question with enough context to be useful?",
          "Both: Is the information accurate, original, maintained and worth a reader's time?",
        ],
      },
      {
        heading: "How to prioritize both",
        paragraphs: [
          "Begin with a real user need and decide which page should address it. Check that the page is accessible to search, has a clear title and heading structure, and provides a complete answer rather than repeating broad advice. Then connect it to relevant pages through descriptive internal links.",
          "Treat visibility in answer interfaces as an outcome to observe, not a result you can promise. If you can measure it reliably, record the source, query set, date and limitations. Continue with the AEO beginner's guide for the core concepts.",
        ],
      },
      {
        heading: "Common misconception",
        paragraphs: [
          "AEO is not simply adding FAQ markup or writing every paragraph as a snippet. Structured data can help systems interpret eligible content, but it does not force a particular display. A page should only use markup that accurately describes content people can see and use.",
        ],
      },
    ],
    related: ["answer-engine-optimization", "how-to-do-answer-engine-optimization", "answer-engine-optimization-examples"],
    references: aeoReferences,
  },
  {
    slug: "how-to-do-answer-engine-optimization",
    title: "How to Do Answer Engine Optimization",
    metaTitle: "How to Do Answer Engine Optimization: A Practical Workflow",
    description: "A practical workflow for finding real questions, improving answer clarity, building useful context and reviewing your work.",
    category: "AI Search",
    publishedAt: "2026-10-07",
    updatedAt: "2026-10-07",
    readingTime: "7 min read",
    sections: [
      {
        heading: "1. Choose a real question and audience",
        paragraphs: [
          "Pick a question people actually ask in your subject area. Use first-party customer conversations if you have them, your site's search data, support questions, community discussions or search suggestions. Note where each question came from and avoid treating one source as a complete picture.",
          "Clarify who needs the answer and what they are trying to do. A beginner asking what a term means needs a different page from a practitioner comparing implementation trade-offs.",
        ],
      },
      {
        heading: "2. Match the page to intent",
        paragraphs: [
          "Review the kinds of pages already serving the query, but do not copy them by default. Decide whether the reader needs a definition, instructions, a comparison, a reference or a worked example. If several distinct needs appear, split them into separate pages and connect them.",
          "Write a one-sentence page promise before drafting. If the page cannot fulfill that promise with available evidence or expertise, narrow the topic or do more research.",
        ],
      },
      {
        heading: "3. Write the answer, then its context",
        paragraphs: [
          "Use a descriptive heading and give a direct, self-contained answer near the top of the relevant section. Define specialized terms and explain conditions that change the recommendation. Follow with the rationale, steps, exceptions or example a reader needs to apply the answer.",
        ],
        bullets: [
          "State what the advice applies to and name important constraints.",
          "Prefer concrete steps and examples over broad claims.",
          "Cite the original source for factual or technical assertions.",
          "Use headings, lists and tables only when they improve comprehension.",
        ],
      },
      {
        heading: "4. Connect, review and update",
        paragraphs: [
          "Link to the most useful related pages with descriptive link text. Review the article on mobile and check its facts, accessibility, page metadata and structured data. Do not add structured data solely to seek a search feature; it must accurately represent visible content and meet the relevant requirements.",
          "After publication, record what you can actually observe and revisit the page when its sources, topic or user needs change. The AEO beginner's guide explains the principles behind this workflow; the examples guide shows illustrative patterns.",
        ],
      },
    ],
    related: ["answer-engine-optimization", "aeo-vs-seo", "answer-engine-optimization-examples"],
    references: aeoReferences,
  },
  {
    slug: "answer-engine-optimization-examples",
    title: "Answer Engine Optimization Examples",
    metaTitle: "Answer Engine Optimization Examples: Clear Page Patterns",
    description: "Educational examples of answer-first structure, helpful comparisons and transparent supporting evidence.",
    category: "AI Search",
    publishedAt: "2026-10-07",
    updatedAt: "2026-10-07",
    readingTime: "5 min read",
    sections: [
      {
        heading: "A definition with a useful boundary",
        paragraphs: [
          "Question: What is a canonical URL? Weak answer: “It is an SEO tag.” More useful answer: “A canonical URL is a page's declared preferred URL when similar or duplicate pages exist. It is a signal to search engines, not an absolute directive, so it should be consistent with the site's URL and indexing setup.”",
          "The improved version defines the term and includes an important limitation. A reader can understand the concept without mistaking the canonical element for a guaranteed instruction.",
        ],
      },
      {
        heading: "A process with actionable steps",
        paragraphs: [
          "Question: How do I review internal links? Instead of saying “add more links,” explain a sequence: identify the page's purpose, find relevant pages that already mention the topic, add natural descriptive links where they help, then check the destination and crawl path.",
          "This is a content-structure illustration, not a measured result. Actual recommendations depend on the site, its audience and the pages involved.",
        ],
      },
      {
        heading: "A comparison with explicit criteria",
        paragraphs: [
          "Question: Should I use a category page or a standalone guide? A useful comparison names the criteria—topic breadth, reader task, maintenance needs and overlap with existing pages—then explains the trade-offs. It avoids declaring one format universally superior.",
        ],
      },
      {
        heading: "Make examples verifiable",
        paragraphs: [
          "A strong example labels assumptions, distinguishes opinion from evidence and links to supporting references. If it describes a real-world outcome, explain the source and methodology. When no measured study is available, keep the example educational and do not imply a conversion lift, ranking change or citation result.",
          "For the principles behind these patterns, read the AEO beginner's guide and the step-by-step AEO workflow.",
        ],
      },
    ],
    related: ["answer-engine-optimization", "aeo-vs-seo", "how-to-do-answer-engine-optimization"],
    references: aeoReferences,
  },
  {
    slug: "keyword-research",
    title: "Keyword Research: A Practical Starting Point",
    metaTitle: "Keyword Research: A Practical, Intent-Led Guide",
    description: "Turn audience questions and search language into a focused, intent-led content plan.",
    category: "SEO",
    publishedAt: "2026-10-07",
    updatedAt: "2026-10-07",
    readingTime: "5 min read",
    sections: [
      { heading: "Begin with audience language", paragraphs: ["Keyword research is a way to understand how people describe a need, not a contest to collect the largest list. Start with customer questions, product language, support requests and the terminology used in your field. Record the audience and task alongside each phrase.", "Use search suggestions and available search data to broaden the list. Treat third-party volume estimates as directional estimates rather than exact demand or a promise of traffic."] },
      { heading: "Group by topic and intent", paragraphs: ["Cluster phrases that represent the same underlying task, then decide whether they deserve one page or several. A single page can answer close variants of a question. Distinct intents—learning a concept versus choosing a vendor, for example—often need different formats.", "Look at the current results as one clue about intent, not as a template to copy. Search results vary by context and can change."] },
      { heading: "Prioritize what you can serve well", paragraphs: ["Consider relevance to your audience, whether the page can add something useful, the effort to create and maintain it, and how it supports your wider site. A lower-volume but specific question may be a better fit than a broad topic your site cannot credibly cover.", "Write a page brief with its audience, question, intent, unique contribution and related internal links before drafting."] },
      { heading: "Review the plan over time", paragraphs: ["After publishing, use first-party data where available to see what people search for and whether the page serves the intended task. Keep the date, source and limitations of each observation. Revisit the plan when the product, audience or subject changes."] },
    ],
    related: ["search-intent", "on-page-seo", "technical-seo"],
    references: [{ label: "Google Search Central: Creating helpful, reliable, people-first content", href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" }],
  },
  {
    slug: "search-intent",
    title: "Search Intent: Match a Page to the Need Behind a Query",
    metaTitle: "Search Intent: Understand What a Searcher Needs",
    description: "Recognize informational, navigational and action-oriented intent, then choose a page format that serves it.",
    category: "SEO",
    publishedAt: "2026-10-07",
    updatedAt: "2026-10-07",
    readingTime: "5 min read",
    sections: [
      { heading: "What search intent describes", paragraphs: ["Search intent is the task or need behind a query. The same words can mean different things to different people, so use the phrase as a research prompt rather than a fixed label.", "Common shorthand includes informational queries (learn or understand), navigational queries (reach a known destination), and commercial or transactional queries (compare or take action). These categories overlap and are not a complete description of every search."] },
      { heading: "Research the task before choosing a format", paragraphs: ["Review the wording, the context in which the query appears and the kinds of pages search systems currently show. Compare those signals with conversations and first-party research. Ask what would let a reader finish the task, not just what keywords appear on the page.", "A how-to guide, product page, glossary entry and comparison serve different jobs. If your planned page does not meet the actual need, revise the format or choose a different topic."] },
      { heading: "Make the page promise clear", paragraphs: ["State who the page is for and what it helps them understand or do. Put important information where readers can find it, use specific headings and link to next steps when they are genuinely relevant.", "Avoid combining unrelated intents into one page to target more phrases. Separate pages can help when needs differ substantially, but near-duplicate pages can confuse readers and create maintenance work."] },
      { heading: "Validate without overclaiming", paragraphs: ["Use feedback, search queries and page analytics available to you to assess whether the page appears to serve its purpose. A click, impression or ranking alone does not prove satisfaction. Keep the evidence and the interpretation distinct, and update the page when the need changes."] },
    ],
    related: ["keyword-research", "on-page-seo", "answer-engine-optimization"],
    references: [{ label: "Google Search Central: Creating helpful, reliable, people-first content", href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" }],
  },
  {
    slug: "on-page-seo",
    title: "On-Page SEO: A Clear, Useful Checklist",
    metaTitle: "On-Page SEO: A Practical Page Review Checklist",
    description: "Improve page titles, headings, content structure, links and image context with people-first on-page practices.",
    category: "SEO",
    publishedAt: "2026-10-07",
    updatedAt: "2026-10-07",
    readingTime: "5 min read",
    sections: [
      { heading: "Start with the page's purpose", paragraphs: ["Before editing tags, name the audience, the task and the main subject. Check that the page provides distinct value, answers the expected questions and is not competing with a more appropriate page on your own site.", "A useful page title describes the content accurately and helps people choose whether to visit. A meta description can summarize the page, but search engines may generate a different snippet."] },
      { heading: "Organize content for readers", paragraphs: ["Use one clear main heading and supporting headings that describe the sections beneath them. Headings should create a logical outline, not serve as a place to repeat keywords. Put essential context near the answer and explain unfamiliar terms.", "Use lists, tables and images when they make the material easier to follow. Add descriptive alternative text when an image conveys information; leave decorative images appropriately empty."] },
      { heading: "Connect the page to the site", paragraphs: ["Add internal links where they help a reader continue, using link text that makes the destination understandable. Check that links work and the destination adds relevant detail. Avoid generic repeated anchors or links added solely to manipulate signals.", "Review canonical URLs, indexability and structured data as part of a wider technical check. Ensure any markup reflects information visible on the page."] },
      { heading: "Use the checklist and review", paragraphs: ["Check the page on mobile, confirm accessible color contrast and keyboard navigation, and look for stale or unsupported claims. A SERP preview can help review metadata, but it is only an approximation—not a prediction of how a search engine will display the page.", "Revisit the page when its facts, links, audience needs or purpose change."] },
    ],
    related: ["keyword-research", "search-intent", "technical-seo"],
    references: [
      { label: "Google Search Central: SEO Starter Guide", href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { label: "Google Search Central: Creating helpful, reliable, people-first content", href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
    ],
  },
  {
    slug: "technical-seo",
    title: "Technical SEO: The Essential Foundations",
    metaTitle: "Technical SEO: Crawling, Indexing and Site Foundations",
    description: "Understand crawling, indexing, canonical URLs, sitemaps and performance checks before expanding a site.",
    category: "SEO",
    publishedAt: "2026-10-07",
    updatedAt: "2026-10-07",
    readingTime: "6 min read",
    sections: [
      { heading: "Make important pages accessible", paragraphs: ["Technical SEO begins with reliable access. Confirm that important pages return the expected status, can be reached through site navigation and do not require interactions that prevent discovery. Check robots directives carefully: a crawl block and a noindex directive are different controls.", "Review internal links, redirects and broken destinations. Prioritize pages that matter to users instead of assuming every URL should be indexed."] },
      { heading: "Understand indexing signals", paragraphs: ["A sitemap can help communicate which canonical URLs you want systems to consider, but submitting one does not guarantee crawling or indexing. Use consistent canonical URLs and avoid pointing canonical annotations to unrelated destinations.", "Check rendered pages for meaningful content, metadata and structured data. Markup should be accurate and eligible; it cannot force rich results or answer visibility."] },
      { heading: "Review speed and usability", paragraphs: ["Use field data when available to understand real user experience, and lab tests to diagnose potential issues. Check that images are sized appropriately, layout does not shift unexpectedly and essential interactions respond. Test representative templates on mobile.", "Accessibility is part of a sound experience. Review semantic structure, labels, keyboard operation and contrast rather than treating a single automated audit as a complete assessment."] },
      { heading: "Prioritize, document and verify", paragraphs: ["Fix issues according to user impact, scope and confidence in the diagnosis. Document the affected templates, evidence and the change made. Recheck the same pages after release and distinguish technical corrections from changes in search performance.", "For a wider editorial review, see the on-page SEO checklist and the keyword research guide."] },
    ],
    related: ["on-page-seo", "keyword-research", "search-intent"],
    references: [
      { label: "Google Search Central: Technical requirements", href: "https://developers.google.com/search/docs/essentials/technical" },
      { label: "Google Search Central: Build and submit a sitemap", href: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap" },
      { label: "web.dev: Web Vitals", href: "https://web.dev/articles/vitals" },
    ],
  },
];
