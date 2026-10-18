"use client";

import { useEffect, useMemo, useState } from "react";

const seoChecklistSeed = [
  "Define the page goal and primary conversion action.",
  "Confirm the page title is compelling and relevant.",
  "Add a clear H1 and supporting heading structure.",
  "Check metadata length and keyword alignment.",
  "Review internal links to related resources.",
  "Audit schema and structured data eligibility.",
  "Confirm mobile usability and page speed.",
  "Validate accessibility with contrast and focus states.",
];

export function SerpPreviewTool() {
  const [title, setTitle] = useState("GrowthWithAI | SEO and AI Search Growth Strategy");
  const [description, setDescription] = useState(
    "Practical strategies, tools and research for websites, apps, search, content, and digital growth.",
  );
  const [url, setUrl] = useState("growthwithai.com/seo");

  return (
    <div className="rounded-3xl border border-white/10 bg-[#111214] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
      <label className="mb-3 block text-sm text-[#d8d0c4]">Page title</label>
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        className="mb-4 w-full rounded-2xl border border-white/10 bg-[#09090b] px-3 py-2 text-[#f4efe8] outline-none ring-0 transition focus:border-lime-400/60"
      />

      <label className="mb-3 block text-sm text-[#d8d0c4]">URL</label>
      <input
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        className="mb-4 w-full rounded-2xl border border-white/10 bg-[#09090b] px-3 py-2 text-[#f4efe8] outline-none ring-0 transition focus:border-lime-400/60"
      />

      <label className="mb-3 block text-sm text-[#d8d0c4]">Meta description</label>
      <textarea
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        className="mb-6 min-h-24 w-full rounded-2xl border border-white/10 bg-[#09090b] px-3 py-2 text-[#f4efe8] outline-none ring-0 transition focus:border-lime-400/60"
      />

      <div className="rounded-2xl border border-white/10 bg-[#09090b] p-4">
        <div className="text-sm text-[#7dd3fc]">{url}</div>
        <h3 className="mt-2 text-xl font-medium text-[#f4efe8]">{title || "Untitled page"}</h3>
        <p className="mt-2 text-sm leading-6 text-[#d8d0c4]">{description || "Add a meta description for search preview context."}</p>
      </div>
    </div>
  );
}

export function UTMBuilderTool() {
  const [baseUrl, setBaseUrl] = useState("https://growthwithai.pages.dev//seo");
  const [source, setSource] = useState("newsletter");
  const [medium, setMedium] = useState("email");
  const [campaign, setCampaign] = useState("seo-launch");
  const [content, setContent] = useState("hero-cta");
  const [term, setTerm] = useState("answer engine optimization");

  const url = useMemo(() => {
    const params = new URLSearchParams({
      utm_source: source,
      utm_medium: medium,
      utm_campaign: campaign,
      utm_content: content,
      utm_term: term,
    });
    return `${baseUrl}?${params.toString()}`;
  }, [baseUrl, campaign, content, medium, source, term]);

  return (
    <div className="rounded-3xl border border-white/10 bg-[#111214] p-5">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm text-[#d8d0c4]">
          Base URL
          <input value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-[#09090b] px-3 py-2 text-[#f4efe8]" />
        </label>
        <label className="text-sm text-[#d8d0c4]">
          Source
          <input value={source} onChange={(e) => setSource(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-[#09090b] px-3 py-2 text-[#f4efe8]" />
        </label>
        <label className="text-sm text-[#d8d0c4]">
          Medium
          <input value={medium} onChange={(e) => setMedium(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-[#09090b] px-3 py-2 text-[#f4efe8]" />
        </label>
        <label className="text-sm text-[#d8d0c4]">
          Campaign
          <input value={campaign} onChange={(e) => setCampaign(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-[#09090b] px-3 py-2 text-[#f4efe8]" />
        </label>
        <label className="text-sm text-[#d8d0c4]">
          Content
          <input value={content} onChange={(e) => setContent(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-[#09090b] px-3 py-2 text-[#f4efe8]" />
        </label>
        <label className="text-sm text-[#d8d0c4]">
          Term
          <input value={term} onChange={(e) => setTerm(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-[#09090b] px-3 py-2 text-[#f4efe8]" />
        </label>
      </div>
      <div className="mt-6 rounded-2xl border border-lime-400/30 bg-lime-400/10 p-4">
        <p className="mb-2 text-xs uppercase tracking-[0.2em] text-lime-300">Campaign URL</p>
        <code className="break-all text-sm text-[#f4efe8]">{url}</code>
      </div>
    </div>
  );
}

export function RobotsMetaTool() {
  const [index, setIndex] = useState("index");
  const [follow, setFollow] = useState("follow");
  const [snippet, setSnippet] = useState("snippet");
  const [archive, setArchive] = useState("archive");

  return (
    <div className="rounded-3xl border border-white/10 bg-[#111214] p-5">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm text-[#d8d0c4]">
          Indexing
          <select value={index} onChange={(e) => setIndex(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-[#09090b] px-3 py-2 text-[#f4efe8]">
            <option value="index">index</option>
            <option value="noindex">noindex</option>
          </select>
        </label>
        <label className="text-sm text-[#d8d0c4]">
          Follow
          <select value={follow} onChange={(e) => setFollow(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-[#09090b] px-3 py-2 text-[#f4efe8]">
            <option value="follow">follow</option>
            <option value="nofollow">nofollow</option>
          </select>
        </label>
        <label className="text-sm text-[#d8d0c4]">
          Snippet
          <select value={snippet} onChange={(e) => setSnippet(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-[#09090b] px-3 py-2 text-[#f4efe8]">
            <option value="snippet">snippet</option>
            <option value="nosnippet">nosnippet</option>
          </select>
        </label>
        <label className="text-sm text-[#d8d0c4]">
          Archive
          <select value={archive} onChange={(e) => setArchive(e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-[#09090b] px-3 py-2 text-[#f4efe8]">
            <option value="archive">archive</option>
            <option value="noarchive">noarchive</option>
          </select>
        </label>
      </div>
      <div className="mt-6 rounded-2xl border border-white/10 bg-[#09090b] p-4">
        <code className="block text-sm text-lime-300">
          {`<meta name="robots" content="${index}, ${follow}, ${snippet}, ${archive}" />`}
        </code>
      </div>
    </div>
  );
}

export function SeoChecklistTool() {
  const [items, setItems] = useState<string[]>(() => {
    if (typeof window === "undefined") {
      return seoChecklistSeed;
    }

    const saved = window.localStorage.getItem("growthwithai-seo-checklist");
    if (!saved) {
      return seoChecklistSeed;
    }

    try {
      const parsed = JSON.parse(saved) as string[];
      return Array.isArray(parsed) && parsed.length ? parsed : seoChecklistSeed;
    } catch {
      return seoChecklistSeed;
    }
  });

  useEffect(() => {
    window.localStorage.setItem("growthwithai-seo-checklist", JSON.stringify(items));
  }, [items]);

  const toggleItem = (item: string) => {
    setItems((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item],
    );
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#111214] p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-medium text-[#f4efe8]">SEO checklist</h3>
        <button
          type="button"
          onClick={() => setItems(seoChecklistSeed)}
          className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-[#d8d0c4] transition hover:border-lime-400/60 hover:text-lime-300"
        >
          Reset
        </button>
      </div>

      <ul className="mt-5 space-y-3">
        {seoChecklistSeed.map((item) => {
          const checked = items.includes(item);
          return (
            <li key={item}>
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-[#09090b] px-3 py-3 text-[#f4efe8]">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(item)}
                  className="mt-1 h-4 w-4 accent-lime-400"
                />
                <span className={checked ? "text-lime-300 line-through decoration-lime-300/80" : "text-[#f4efe8]"}>
                  {item}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
