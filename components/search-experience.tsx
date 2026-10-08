"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { guideArticles } from "@/lib/guides";
import { optimizationCategories } from "@/lib/site";

export function SearchExperience() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  const normalized = query.trim().toLocaleLowerCase();
  const guideResults = useMemo(
    () => normalized
      ? guideArticles.filter((guide) =>
          `${guide.title} ${guide.description} ${guide.category}`.toLocaleLowerCase().includes(normalized),
        )
      : [],
    [normalized],
  );
  const topicResults = useMemo(
    () => normalized
      ? optimizationCategories.filter((topic) =>
          `${topic.title} ${topic.description} ${topic.detail}`.toLocaleLowerCase().includes(normalized),
        )
      : [],
    [normalized],
  );

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <form action="/search" className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="search-query">Search guides and topics</label>
        <input
          id="search-query"
          autoComplete="off"
          name="q"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try “technical SEO” or “AEO”"
          className="min-h-12 flex-1 rounded-2xl border border-white/10 bg-[#101012] px-4 text-white outline-none focus:border-[#007FFF]/70"
        />
        <button className="button-primary" type="submit">Search →</button>
      </form>

      {normalized ? (
        <div className="mt-10 space-y-10" aria-live="polite">
          <p className="text-sm text-zinc-400">{guideResults.length + topicResults.length} matching guides and topics</p>
          {guideResults.length ? (
            <section>
              <h2 className="text-xl font-semibold text-white">Guides</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {guideResults.map((guide) => (
                  <Link key={guide.slug} href={`/guides/${guide.slug}`} className="premium-card p-5">
                    <span className="eyebrow">{guide.category}</span>
                    <h3 className="mt-2 font-semibold text-white">{guide.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{guide.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
          {topicResults.length ? (
            <section>
              <h2 className="text-xl font-semibold text-white">Topics</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {topicResults.map((topic) => (
                  <Link key={topic.title} href={topic.href} className="premium-card p-5">
                    <h3 className="font-semibold text-white">{topic.title}</h3>
                    <p className="mt-2 text-sm text-zinc-400">{topic.detail}</p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
          {!guideResults.length && !topicResults.length ? (
            <p className="rounded-2xl border border-white/10 bg-[#101012] p-5 text-zinc-400">No guides or topics match that search. Try a broader phrase.</p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
