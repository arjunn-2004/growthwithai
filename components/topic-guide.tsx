import Link from "next/link";
import { topicGuides, type TopicGuideKey } from "@/lib/topic-guides";

export function TopicGuide({ topic }: { topic: TopicGuideKey }) {
  const guide = topicGuides[topic];

  return (
    <section className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <article className="max-w-4xl">
        <p className="eyebrow">Topic guide</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">{guide.title}</h2>
        <p className="mt-5 text-base leading-8 text-zinc-300">{guide.overview}</p>
      </article>

      <div>
        <div className="mb-7 max-w-3xl">
          <p className="eyebrow">The foundations</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">The important parts, and how they fit together</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {guide.foundations.map((item, index) => (
            <article className="premium-card p-6" key={item.title}>
              <span className="card-index">0{index + 1}</span>
              <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{item.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <section>
          <p className="eyebrow">Practical workflow</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">A useful place to start</h2>
          <ol className="mt-6 space-y-4">
            {guide.workflow.map((step, index) => (
              <li className="flex gap-4 rounded-2xl border border-white/10 bg-[#111214] p-5" key={step}>
                <span className="text-sm font-semibold text-lime-300">0{index + 1}</span>
                <span className="text-sm leading-6 text-zinc-300">{step}</span>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <p className="eyebrow">Common mistakes</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">What to watch out for</h2>
          <ul className="mt-6 space-y-4">
            {guide.pitfalls.map((pitfall) => (
              <li className="rounded-2xl border border-white/10 bg-[#111214] p-5 text-sm leading-6 text-zinc-400" key={pitfall}>
                {pitfall}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div>
        <p className="eyebrow">Continue learning</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">Related articles and topics</h2>
        <div className="mt-6 flex flex-col items-start gap-4">
          {guide.reading.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        className="inline-flex items-center gap-2 py-1 text-base font-medium text-white hover:opacity-75 transition"
        >
          <span className="underline underline-offset-4">
            {item.title}
          </span>
          <span aria-hidden="true">→</span>
      </Link>
        ))}
      </div>
      </div>
    </section>
  );
}
