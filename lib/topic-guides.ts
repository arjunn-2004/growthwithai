export type TopicGuide = {
  title: string;
  overview: string;
  foundations: { title: string; description: string }[];
  workflow: string[];
  pitfalls: string[];
  reading: { title: string; href: string }[];
};

export const topicGuides = {
  seo: {
    title: "How SEO works in practice",
    overview:
      "Search engine optimization brings together the technical conditions that let pages be discovered, the content that satisfies a search need, and the signals that help people judge whether a result is useful and trustworthy. SEO is ongoing maintenance and publishing work, not a switch that guarantees a particular position or amount of traffic.",
    foundations: [
      { title: "Crawling and indexing", description: "Make important pages accessible to crawlers, return the right status codes, use consistent canonical URLs, and avoid accidentally blocking content that should be discoverable." },
      { title: "Intent-led pages", description: "Understand the task behind a query and create a page format that helps someone complete it. A page should add useful detail rather than repeat a phrase for its own sake." },
      { title: "Site structure and links", description: "Organize related pages into understandable paths. Descriptive internal links help readers move between concepts and help crawlers find relationships across a site." },
      { title: "Useful measurement", description: "Review search impressions, clicks, indexing, and page quality together. Separate a technical issue from a demand or relevance issue before deciding what to change." },
    ],
    workflow: [
      "Choose the audience, topic and reader task the site should serve.",
      "Check that the relevant page can be crawled, indexed and reached through site navigation.",
      "Map the topic to a clear page purpose, useful evidence and related internal links.",
      "Publish the improvement, annotate the change and review search and user signals over an appropriate period.",
    ],
    pitfalls: [
      "Treating keyword frequency, a plugin score or a single ranking as the whole strategy.",
      "Publishing near-duplicate pages that compete with each other instead of serving distinct needs.",
      "Changing URLs or technical directives without checking redirects, canonicals and indexability.",
    ],
    reading: [
      { title: "Technical SEO: The Essential Foundations", href: "/guides/technical-seo" },
      { title: "On-Page SEO: A Clear, Useful Checklist", href: "/guides/on-page-seo" },
      { title: "Keyword Research: A Practical Starting Point", href: "/guides/keyword-research" },
    ],
  },
  aiSearch: {
    title: "How to approach AI search",
    overview:
      "AI search includes interfaces that summarize, synthesize or respond to questions using information from one or more sources. Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) are evolving labels for work that makes information easier to understand and verify. No writing format, markup or optimization practice guarantees that a product will select, cite or display a page.",
    foundations: [
      { title: "Answer real questions", description: "Use the language and context of the audience. Put a concise answer near the question, then explain qualifications, steps and edge cases that make the answer useful." },
      { title: "Make claims verifiable", description: "Distinguish fact from opinion, provide relevant sources for important claims, and keep dates, definitions and named entities consistent across the page." },
      { title: "Build context around the answer", description: "A short response may be easy to scan but incomplete by itself. Include the reasoning, examples, constraints and terminology readers need to understand it." },
      { title: "Keep technical access sound", description: "Useful content still needs a crawlable, accessible page. Clear HTML, descriptive links and stable URLs support ordinary site discovery without promising inclusion in any answer product." },
    ],
    workflow: [
      "Collect questions from customers, support conversations, search data and subject-matter experts.",
      "Write a direct answer that addresses the question and states important limits.",
      "Add original explanation, evidence, examples and links to trusted primary sources where appropriate.",
      "Review accuracy and clarity regularly; treat search-product appearances as observations, not guaranteed outcomes.",
    ],
    pitfalls: [
      "Assuming a special markup tag or a particular phrase guarantees an AI citation.",
      "Producing large volumes of generic summaries without a clear audience or added value.",
      "Using unsupported claims, vague authorship or stale information where readers need evidence.",
    ],
    reading: [
      { title: "Answer Engine Optimization: A Practical Beginner's Guide", href: "/guides/answer-engine-optimization" },
      { title: "AEO vs SEO: What Is the Difference?", href: "/guides/aeo-vs-seo" },
      { title: "How to Do Answer Engine Optimization", href: "/guides/how-to-do-answer-engine-optimization" },
    ],
  },
  aso: {
    title: "How app store optimization works",
    overview:
      "App Store Optimization (ASO) is the work of helping the right people find an app in a store and understand its value before installing it. Store search, browse surfaces and listing layouts vary by platform and market, so ASO combines research, accurate listing information, creative presentation and careful measurement rather than relying on one universal ranking formula.",
    foundations: [
      { title: "Audience and store language", description: "Research how likely users describe the problem the app solves. Map relevant terms to the fields each store actually uses and follow the store's current metadata policies." },
      { title: "A clear value proposition", description: "Use the app name, subtitle and description to explain what the product does, who it helps and what makes it meaningfully different." },
      { title: "Useful creative assets", description: "Screenshots and previews should show real product experiences and communicate a small number of benefits at a readable size. Do not imply features the app does not provide." },
      { title: "The full install journey", description: "Listing conversion is only one part of success. Consider activation, retention, ratings and user feedback so that acquisition promises match the product experience." },
    ],
    workflow: [
      "Define the target audience, primary use case and markets or languages in scope.",
      "Audit store fields, competitor positioning and search language within each target store.",
      "Improve metadata and creative assets while keeping every claim accurate and policy-compliant.",
      "Track store visibility, listing visits, installs and downstream product quality by market and acquisition source.",
    ],
    pitfalls: [
      "Stuffing metadata with repetitive keywords or using misleading competitor names.",
      "Reusing one listing and one set of screenshots across markets without checking language and cultural fit.",
      "Optimizing install volume while ignoring poor activation, retention or mismatched expectations.",
    ],
    reading: [
      { title: "Content strategy", href: "/content" },
      { title: "User experience", href: "/ux" },
      { title: "Conversion rate optimization", href: "/cro" },
    ],
  },
  performance: {
    title: "How to improve web performance",
    overview:
      "Web performance is the perceived and measured speed, responsiveness and stability of a digital experience. It is shaped by servers, networks, code, media, third-party services and the device in use. A useful performance program measures real user conditions, identifies the largest sources of friction and verifies that an improvement did not damage accessibility or functionality.",
    foundations: [
      { title: "Loading", description: "Prioritize the content people need first. Review server response, render-blocking resources, image sizing, caching and unnecessary downloads." },
      { title: "Responsiveness", description: "Keep the main thread available for user input. Investigate long tasks, excessive JavaScript and work triggered by interactions." },
      { title: "Visual stability", description: "Reserve space for images, embeds and other late-loading content. Stable layouts prevent controls and text from moving unexpectedly." },
      { title: "Field and diagnostic data", description: "Laboratory tests help isolate causes under repeatable conditions; field data shows how pages behave across actual users, devices and networks. Use both for context." },
    ],
    workflow: [
      "Choose the pages and user journeys where delays have the greatest impact.",
      "Collect repeatable diagnostics and available field measurements across relevant devices.",
      "Identify the heaviest or most disruptive work, then prioritize fixes by user impact and implementation cost.",
      "Measure again after release and check that speed changes preserve content, accessibility and interaction quality.",
    ],
    pitfalls: [
      "Chasing a single synthetic score while ignoring real user experience and page purpose.",
      "Compressing media or removing scripts without checking readability, accessibility and core functionality.",
      "Comparing measurements taken under different devices, network conditions or page states as if they were equivalent.",
    ],
    reading: [
      { title: "SEO foundations", href: "/seo" },
      { title: "User experience", href: "/ux" },
      { title: "Conversion rate optimization", href: "/cro" },
    ],
  },
  ux: {
    title: "What makes a digital experience usable",
    overview:
      "User experience (UX) covers how people understand, navigate and use a product across their full journey. It includes information architecture, content, interaction design, accessibility, visual presentation and the product's response to user actions. Good UX starts by understanding real tasks and constraints rather than assuming that a visually polished interface is automatically easy to use.",
    foundations: [
      { title: "User needs and tasks", description: "Identify who is using the product, what they are trying to do and what context, abilities or constraints shape the task." },
      { title: "Information and interaction", description: "Group related information, use familiar patterns where they help, and make labels, controls and system feedback clear." },
      { title: "Accessibility", description: "Support keyboard navigation, screen-reader semantics, readable contrast, clear focus and content that remains usable at different zoom levels." },
      { title: "Trust and recovery", description: "Explain important decisions, show what happened after an action and provide a clear route to correct errors or change course." },
    ],
    workflow: [
      "Describe the user's goal and map the steps they currently take to reach it.",
      "Review the experience on mobile and desktop, including keyboard and assistive-technology access.",
      "Use observation, support feedback or usability sessions to find specific moments of confusion.",
      "Address the highest-impact barriers and verify the revised journey with representative users.",
    ],
    pitfalls: [
      "Relying on personal preference or visual polish instead of evidence about user tasks.",
      "Making actions visually prominent without explaining their consequences or next steps.",
      "Treating accessibility as a late-stage checklist rather than part of the experience from the start.",
    ],
    reading: [
      { title: "Conversion rate optimization", href: "/cro" },
      { title: "Content strategy", href: "/content" },
      { title: "Performance optimization", href: "/performance" },
      { title: "Landing page UX audit", href: "/examples/landing-page-ux-audit/" },
    ],
  },
  cro: {
    title: "A responsible approach to conversion optimization",
    overview:
      "Conversion Rate Optimization (CRO) is a structured way to understand and improve the share of people who complete a meaningful action. The first task is to define what counts as a valuable conversion and for whom. Good CRO improves clarity and removes unnecessary barriers; it does not trick people into acting or treat every extra click as success.",
    foundations: [
      { title: "A meaningful outcome", description: "Define the action and its context: a qualified enquiry, completed purchase, successful registration or another outcome tied to a real user and business need." },
      { title: "Intent and message match", description: "Connect the promise that brought someone to a page with its explanation, evidence and next step. Resolve uncertainty before asking for commitment." },
      { title: "Friction and confidence", description: "Review confusing forms, unexpected costs, weak error handling, missing trust information and other obstacles in the actual journey." },
      { title: "Evidence and guardrails", description: "Use analytics, qualitative research and experiments appropriately. Monitor quality, cancellations, complaints and accessibility alongside conversion rate." },
    ],
    workflow: [
      "Choose a specific audience, journey and meaningful conversion definition.",
      "Combine funnel data with user feedback to describe a concrete problem.",
      "Write a testable hypothesis that explains the proposed change and expected user benefit.",
      "Use a suitable evaluation method, check guardrail measures and document limitations before interpreting results.",
    ],
    pitfalls: [
      "Optimizing button clicks or raw lead counts while ignoring downstream quality and user outcomes.",
      "Running a test without enough data, a clear hypothesis or a plan for interpreting uncertainty.",
      "Using false urgency, hidden terms or confusing choice patterns to force short-term action.",
    ],
    reading: [
      { title: "User experience", href: "/ux" },
      { title: "Content strategy", href: "/content" },
      { title: "Optimization examples", href: "/examples" },
    ],
  },
  content: {
    title: "Build a useful content system",
    overview:
      "Content optimization is the ongoing work of planning, creating and maintaining information that serves a defined audience. A strong content system connects real needs to clear page purposes, subject expertise, useful structure and dependable maintenance. Publishing more pages is not a substitute for making each page accurate, distinct and worth a reader's time.",
    foundations: [
      { title: "Audience and intent", description: "Identify the reader, their current knowledge and the task or question they want to resolve. Use that understanding to choose the format and depth." },
      { title: "Distinct, useful information", description: "Explain the subject with enough detail to help. Add original expertise, examples, process knowledge or carefully sourced facts rather than rephrasing existing pages." },
      { title: "Clear structure", description: "Use descriptive titles, meaningful headings, concise introductions, examples and links that help readers move between related ideas." },
      { title: "Editorial quality and upkeep", description: "Set review expectations for authorship, factual accuracy, sources, publication dates and updates. Consolidate or retire pages that no longer serve a clear purpose." },
    ],
    workflow: [
      "Choose a reader need and confirm that it is not already well served by an existing page.",
      "Outline the answer, supporting context, evidence and useful next steps before drafting.",
      "Edit for accuracy, clarity, accessibility, originality and consistency with the page's promise.",
      "Publish with relevant internal links, then review feedback and update the page when facts or needs change.",
    ],
    pitfalls: [
      "Creating pages mainly to target keyword variations with no distinct reader value.",
      "Treating generative drafting as a replacement for subject expertise, verification and editorial review.",
      "Leaving outdated facts, broken links or conflicting versions online without an update plan.",
    ],
    reading: [
      { title: "Search intent: match a page to the need behind a query", href: "/guides/search-intent" },
      { title: "Answer Engine Optimization guide", href: "/guides/answer-engine-optimization" },
      { title: "SEO foundations", href: "/seo" },
    ],
  },
} satisfies Record<string, TopicGuide>;

export type TopicGuideKey = keyof typeof topicGuides;
