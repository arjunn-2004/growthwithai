import Link from "next/link";
import { Breadcrumbs, PageHero } from "@/components/site-shell";
import { makeMetadata, toolIdeas } from "@/lib/site";

export const metadata = { 
  ...makeMetadata(
  "Digital Optimization Tools — Coming Soon",
  "Seven planned digital optimization tools are in development. In the meantime, explore practical articles and detailed topic guides.",
  "/tools",
),
 robots: {
    index: false,
    follow: true,
  },
};

export default function ToolsPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/tools", label: "Tools" }]} />
      <PageHero
        eyebrow="Tools · Coming soon"
        title="Practical tools are on the way."
        subtitle="All seven tools are in development."
        description="The tools below are planned, not available to use yet. For now, explore the in-depth guides and topic hubs for useful workflows and advice."
        actions={
          <>
            <Link href="/guides" className="button-primary">Explore the guides</Link>
            <Link href="/seo" className="button-secondary">Browse topic hubs</Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="eyebrow">Planned tools</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white">Seven focused utilities. Coming soon.</h2>
          <p className="mt-4 text-base leading-7 text-zinc-400">Each tool will be marked available only when it is ready. These previews describe planned functionality and should not be treated as working utilities.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {toolIdeas.map((tool) => (
            <article className="premium-card p-6" key={tool.title}>
              <span className="tool-state">Coming soon</span>
              <h3 className="mt-5 text-xl font-semibold text-white">{tool.title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{tool.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
