import Link from "next/link";
import { Breadcrumbs, PageHero } from "@/components/site-shell";
import { makeMetadata } from "@/lib/site";

export const metadata = { 
  ...makeMetadata(
  "GrowthWithAI Labs — Coming Soon",
  "GrowthWithAI Labs is not active yet. Explore evidence-aware articles and detailed guides on digital optimization.",
  "/labs",
  ),
    robots: {
      index: false,
      follow: true,
  },
};

export default function LabsPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/labs", label: "Labs" }]} />
      <PageHero
        eyebrow="GrowthWithAI Labs · Coming soon"
        title="The Labs are not open yet."
        subtitle="We will share transparent experiments when they are ready."
        description="There are no active studies or results to report at this time. The site currently focuses on educational articles and practical explanations—not unverified performance claims."
        actions={
          <>
            <Link href="/guides" className="button-primary">Explore the guides</Link>
            <Link href="/resources" className="button-secondary">Browse learning resources</Link>
          </>
        }
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="premium-card max-w-3xl p-7 sm:p-9">
          <p className="eyebrow">Coming soon</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">Clear questions. Careful methods. Honest reporting.</h2>
          <p className="mt-4 text-sm leading-7 text-zinc-400">If Labs opens in the future, each published study will describe its question, method, limits and evidence. Until then, read the topic guides for practical information you can apply to your own work.</p>
          <Link href="/seo" className="card-link mt-6">Start with SEO foundations <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
