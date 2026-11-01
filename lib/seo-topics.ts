import type { GuideArticle } from "@/lib/guides";

export const seoTopics = [
  {
    slug: "technical-seo",
    title: "Technical SEO",
    metaTitle: "Technical SEO: Crawling, Indexing & Site Quality",
    metaDescription:
      "Explore technical SEO foundations including crawling, indexing, rendering, site architecture, Core Web Vitals and a practical checklist.",
    description:
      "Technical SEO covers the systems that help important pages be discovered, accessed, rendered and understood. This hub maps the key areas and points to a deeper guide.",
    definition:
      "Technical SEO is the work of making a website accessible and understandable to search systems while maintaining a reliable experience for people. It includes crawl access, indexation signals, page delivery, site structure and technical quality.",
    whyItMatters:
      "If key pages cannot be reached or interpreted as intended, their content may be harder to discover or use. Technical checks help identify barriers, but they do not guarantee indexing or rankings.",
    sections: [
      {
        heading: "Crawling and indexation",
        items: [
          { title: "Crawling", description: "Check that important URLs are linked, return the expected response and can be requested by search crawlers." },
          { title: "Indexing", description: "Review indexability directives and canonical signals so eligible pages communicate their intended status." },
          { title: "robots.txt", description: "Use crawl rules carefully. A robots.txt disallow does not remove a URL from search results by itself." },
          { title: "XML sitemaps", description: "List canonical URLs that matter; submission can aid discovery but does not guarantee crawling or inclusion." },
          { title: "Canonical URLs", description: "Use consistent canonical references for duplicate or closely related URLs, and avoid pointing to unrelated pages." },
          { title: "Duplicate content", description: "Find repeated or parameterized pages and decide whether they need consolidation, clearer canonicals or distinct purpose." },
        ],
      },
      {
        heading: "Rendering and site quality",
        items: [
          { title: "Rendering", description: "Confirm that primary content and links remain available in the rendered page, including on mobile." },
          { title: "JavaScript SEO", description: "Test essential content, navigation and metadata when client-side scripts run or fail." },
          { title: "Site architecture", description: "Organize important pages into clear paths that are reachable without relying on search or hidden interactions." },
          { title: "Internal linking", description: "Connect related pages with descriptive anchors that help readers and crawlers understand their relationship." },
          { title: "Redirects and status codes", description: "Return accurate HTTP responses and route moved pages directly to the most relevant destination." },
          { title: "Core Web Vitals", description: "Use field and lab data to diagnose loading, responsiveness and layout stability in context." },
          { title: "Mobile usability", description: "Check that content, controls and navigation work at small viewports and with touch or keyboard input." },
          { title: "Structured data", description: "Keep markup accurate, valid and consistent with visible page content; it does not guarantee enhanced results." },
          { title: "HTTPS", description: "Serve pages and resources securely and avoid mixed-content or insecure redirect paths." },
        ],
      },
    ],
    featuredGuideSlug: "technical-seo",
    relatedGuideSlugs: ["on-page-seo", "keyword-research"],
    problems: [
      "Important pages are orphaned, blocked, or return an unexpected status.",
      "Canonical references point to a different or inconsistent URL.",
      "Navigation or main content is missing in the rendered mobile page.",
      "Redirect chains, broken links, or duplicate URL variants complicate discovery.",
    ],
    checklist: [
      "Check crawl access and indexability for representative important pages.",
      "Verify status codes, canonical URLs, redirects and sitemap entries.",
      "Review rendered content, navigation and links on mobile.",
      "Audit internal links, structured data, HTTPS and performance data.",
      "Recheck the affected URLs after each technical change.",
    ],
    relatedTopics: [
      { href: "/seo/on-page-seo/", label: "On-Page SEO" },
      { href: "/performance/", label: "Performance" },
    ],
  },
  {
    slug: "on-page-seo",
    title: "On-Page SEO",
    metaTitle: "On-Page SEO: Page Content & Optimization",
    metaDescription:
      "Explore on-page SEO topics from title tags, headings and search intent to internal links, images, structured data and content freshness.",
    description:
      "On-page SEO is the practice of making individual pages clear, useful and aligned with the needs they serve. Use this hub to find the core page-level topics and a practical checklist.",
    definition:
      "On-page SEO brings together the content and page elements that help readers understand a page and decide whether it meets their need. It includes titles, headings, information structure, links, media and relevant metadata.",
    whyItMatters:
      "A page with a clear purpose and useful structure is easier to navigate and evaluate. On-page improvements should serve the reader and accurately describe the content, not repeat keywords for their own sake.",
    sections: [
      {
        heading: "Page purpose and structure",
        items: [
          { title: "Search intent", description: "Understand the task behind a query and choose a page format that genuinely helps complete it." },
          { title: "Title tags", description: "Write a concise, accurate title that describes the page; search engines may display a different title." },
          { title: "Meta descriptions", description: "Summarize the page clearly for potential visitors, without treating the description as a ranking guarantee." },
          { title: "H1, H2 and H3 structure", description: "Use one clear main heading and supporting headings that create a logical, descriptive outline." },
          { title: "URLs", description: "Keep URLs readable, stable and relevant to the page. Avoid changing established URLs without a migration plan." },
          { title: "Content structure", description: "Place useful information where readers can find it, and use examples, lists or tables when they improve comprehension." },
        ],
      },
      {
        heading: "Context and page elements",
        items: [
          { title: "Internal links", description: "Link to related resources where they help readers continue, using descriptive anchor text." },
          { title: "Images and alt text", description: "Use images purposefully, provide useful alternative text for informative visuals and optimize file delivery." },
          { title: "Entity and context coverage", description: "Explain relevant names, concepts and relationships naturally so readers have enough context." },
          { title: "Structured data", description: "Add only accurate markup that represents visible content and follows the relevant schema guidance." },
          { title: "Content freshness", description: "Review dates, facts, links and usefulness when the subject or audience needs change." },
        ],
      },
    ],
    featuredGuideSlug: "on-page-seo",
    relatedGuideSlugs: ["search-intent", "technical-seo"],
    checklist: [
      "Confirm the page has a clear audience, purpose and search intent.",
      "Review the title, meta description and logical heading structure.",
      "Make the content accurate, useful, readable and easy to navigate.",
      "Check internal links, image context, alt text and metadata.",
      "Update or consolidate content when it no longer serves a distinct need.",
    ],
    relatedTopics: [
      { href: "/seo/keyword-research/", label: "Keyword Research" },
      { href: "/content/", label: "Content" },
    ],
  },
  {
    slug: "off-page-seo",
    title: "Off-Page SEO",
    metaTitle: "Off-Page SEO: Backlinks, Digital PR & Reputation",
    metaDescription:
      "Learn the foundations of off-page SEO: link quality, digital PR, brand mentions, responsible outreach, reputation and measurement.",
    description:
      "Off-page SEO looks at how a site and its expertise are referenced beyond its own pages. This overview focuses on credibility, relevance and responsible measurement.",
    definition:
      "Off-page SEO describes work outside a website that can contribute to its reputation and discoverability. Relevant editorial references, useful partnerships and accurate public information are more meaningful than link volume alone.",
    whyItMatters:
      "People and systems may use external context to evaluate a source. Sustainable off-page work earns relevant attention through genuine value; no backlink or campaign guarantees a particular search outcome.",
    sections: [
      {
        heading: "References and relationships",
        items: [
          { title: "Backlinks", description: "A link from another site can help people discover a resource. Evaluate its context and usefulness rather than counting links in isolation." },
          { title: "Link quality", description: "Consider editorial relevance, the source's audience and whether a link is a genuine reference, not a manufactured metric." },
          { title: "Anchor text", description: "Descriptive link text should fit the surrounding context. Avoid controlling or repeating exact-match anchors unnaturally." },
          { title: "Digital PR", description: "Share accurate research, expertise or resources with relevant audiences and publications without promising coverage." },
          { title: "Brand mentions", description: "Monitor how a brand is described and correct important factual inaccuracies where appropriate." },
          { title: "Outreach", description: "Contact a relevant publisher with a specific, useful reason. Respect editorial independence and decline deceptive schemes." },
          { title: "Linkable assets", description: "Create resources, data or explanations that serve a real audience and can be independently evaluated." },
        ],
      },
      {
        heading: "Reputation and evaluation",
        items: [
          { title: "Competitor backlink analysis", description: "Use competitor references to understand publication and audience patterns, not as a list to copy indiscriminately." },
          { title: "Spam and manipulative links", description: "Avoid paid links intended to pass ranking credit, link farms, automated schemes and other policy-violating tactics." },
          { title: "Authority and reputation", description: "Build trust through accurate information, transparent expertise, dependable service and relevant third-party recognition." },
          { title: "Off-page measurement", description: "Track relevant mentions, referral visits and relationship quality; distinguish observed change from attributed impact." },
        ],
      },
    ],
    mistakes: [
      "Buying or exchanging links to manipulate search rankings.",
      "Prioritizing domain metrics or link counts over relevance and real audiences.",
      "Sending generic outreach or demanding specific anchor text and placement.",
      "Making unsupported claims about the effect of an individual link.",
    ],
    relatedTopics: [{ href: "/content/", label: "Content" }],
  },
  {
    slug: "local-seo",
    title: "Local SEO",
    metaTitle: "Local SEO: Location-Based Search Foundations",
    metaDescription:
      "Explore local SEO foundations including local intent, business profile accuracy, citations, reviews, location pages and measurement.",
    description:
      "Local SEO helps people find and assess businesses relevant to a place or service area. Start with accurate business details, helpful location information and a dependable customer experience.",
    definition:
      "Local SEO is the work of helping a business appear in relevant location-based discovery. It brings together accurate business information, useful local pages, reputation and a clear understanding of the services and places served.",
    whyItMatters:
      "People searching locally often need trustworthy details before visiting or contacting a business. Consistent information and useful local pages support that decision, while visibility and placement vary by query, location and platform.",
    sections: [
      {
        heading: "Local presence and intent",
        items: [
          { title: "Local search intent", description: "Identify when a query implies a nearby need, a named place or a service area, and provide details that help with the next step." },
          { title: "Google Business Profile", description: "Keep an eligible profile accurate and follow current platform guidelines for categories, addresses and service areas." },
          { title: "NAP consistency", description: "Keep business name, address and phone details accurate across important listings; correct meaningful discrepancies." },
          { title: "Local keyword research", description: "Understand how people describe local services and areas without creating repetitive location phrases." },
          { title: "Location pages", description: "Create a page when it provides genuinely useful, distinct details about a location or service area." },
          { title: "Local citations", description: "Prioritize relevant, trustworthy directories and industry listings over bulk submission services." },
        ],
      },
      {
        heading: "Trust and local measurement",
        items: [
          { title: "Reviews", description: "Invite honest feedback in a policy-compliant way and respond helpfully without incentives or fabricated reviews." },
          { title: "Local backlinks", description: "Build legitimate relationships with local organizations, publications and partners where the connection is meaningful." },
          { title: "Local Pack and Map Pack", description: "Understand these local result formats as variable surfaces; no checklist guarantees inclusion or position." },
          { title: "Local structured data", description: "Use accurate structured data that matches visible business details and the actual business location." },
          { title: "Local SEO measurement", description: "Review calls, visits, direction requests, qualified leads and search visibility with location and attribution context." },
        ],
      },
    ],
    mistakes: [
      "Creating thin pages for locations where the business has no distinct information or service.",
      "Using virtual offices, inaccurate addresses or keyword-stuffed business names.",
      "Offering incentives for reviews or publishing reviews that are not genuine.",
      "Assuming a directory listing or map position guarantees visits or leads.",
    ],
    relatedTopics: [
      { href: "/seo/keyword-research/", label: "Keyword Research" },
      { href: "/seo/on-page-seo/", label: "On-Page SEO" },
    ],
  },
  {
    slug: "keyword-research",
    title: "Keyword Research",
    metaTitle: "Keyword Research: Intent, Clustering & Topic Planning",
    metaDescription:
      "Learn how to research and prioritize search topics using intent, SERP analysis, business value, clustering and a clear page map.",
    description:
      "Keyword research connects audience language to useful pages. This hub introduces the research decisions involved and links to practical guides on keyword planning and search intent.",
    definition:
      "Keyword research is the process of understanding the queries and language people use around a need, then deciding which topics a site can serve well. The goal is a useful content plan, not the largest possible list.",
    whyItMatters:
      "Research helps distinguish different needs, choose an appropriate page format and avoid creating near-duplicates. Search volume and difficulty estimates are directional inputs, not guarantees of traffic or ranking.",
    sections: [
      {
        heading: "Collect and assess ideas",
        items: [
          { title: "Seed keywords", description: "Start with audience questions, product language, support requests and core subject terms." },
          { title: "Long-tail keywords", description: "Use specific queries to understand narrower tasks and wording, while checking that they represent a real audience need." },
          { title: "Search volume", description: "Treat volume estimates as directional and compare sources, time periods and market scope where possible." },
          { title: "Keyword difficulty", description: "Use difficulty scores as rough comparative estimates, not a fixed measure of whether a site can compete." },
          { title: "Search intent", description: "Identify whether people want to learn, compare, navigate or take action; related terms can signal different needs." },
          { title: "SERP analysis", description: "Review visible result types and page formats as clues, then combine them with audience and subject knowledge." },
          { title: "Business value", description: "Consider audience relevance, usefulness, realistic expertise and the role a topic plays in the wider site." },
          { title: "Competitor keywords", description: "Use competitors to discover questions and formats worth evaluating, not as a list to reproduce automatically." },
        ],
      },
      {
        heading: "Organize the content plan",
        items: [
          { title: "Keyword clustering", description: "Group close variants when they reflect the same task; separate topics when the underlying need differs." },
          { title: "Keyword mapping", description: "Assign each distinct need to the most suitable existing or planned page to make purpose and ownership clear." },
          { title: "Cannibalization", description: "Review overlapping pages for conflicting intent and consolidate or differentiate them when readers would benefit." },
          { title: "Topic clusters", description: "Connect a broad hub with useful supporting pages through clear navigation and contextual links." },
          { title: "Prioritization", description: "Balance audience value, evidence, site fit, effort and maintenance rather than relying on volume alone." },
        ],
      },
    ],
    featuredGuideSlug: "keyword-research",
    relatedGuideSlugs: ["search-intent"],
    mistakes: [
      "Choosing topics from volume alone without checking what the searcher needs.",
      "Creating a separate page for every close variation, producing near-duplicate content.",
      "Treating third-party estimates as exact demand or guaranteed results.",
      "Mapping multiple pages to the same intent without a distinct purpose.",
    ],
    relatedTopics: [
      { href: "/seo/on-page-seo/", label: "On-Page SEO" },
      { href: "/content/", label: "Content" },
    ],
  },
] satisfies SeoTopic[];

export const seoTopicSlugs = seoTopics.map(({ slug }) => slug);

export type SeoTopic = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  definition: string;
  whyItMatters: string;
  sections: {
    heading: string;
    items: { title: string; description: string }[];
  }[];
  featuredGuideSlug?: GuideArticle["slug"];
  relatedGuideSlugs?: GuideArticle["slug"][];
  problems?: string[];
  checklist?: string[];
  mistakes?: string[];
  relatedTopics: { href: string; label: string }[];
};
