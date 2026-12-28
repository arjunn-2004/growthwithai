import { Breadcrumbs, PageHero } from "@/components/site-shell";
import { makeMetadata } from "@/lib/site";

export const metadata = makeMetadata(
  "Contact GrowthWithAI",
  "Have a question about a GrowthWithAI guide, SEO tool or digital optimization topic? Find our email contact details and get in touch with the publication.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/contact", label: "Contact" }]} />
      <PageHero
        eyebrow="Contact"
        title="Questions about a guide or tool?"
        subtitle="Get in touch with GrowthWithAI."
        description="GrowthWithAI is an independent digital optimization publication. For questions about our published guides and topic explainers, send an email."
      />

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-[#111214] p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-2xl font-semibold text-[#f4efe8]">Get in touch</h2>
            <p className="mt-4 text-[#d8d0c4]">
              This contact page is for questions about the site and its published material. It is not a strategy-call booking or consulting request form.
            </p>
            <div className="mt-8 space-y-3 text-sm text-[#d8d0c4]">
              <p>Email: <a className="text-[#007FFF] underline underline-offset-4" href="mailto:hello@growthwithai.com">hello@growthwithai.com</a></p>
              <p>Location: Remote-first, global</p>
            </div>
          </div>

          <div className="flex flex-col items-start justify-center rounded-3xl border border-white/10 bg-[#09090b] p-6">
            <p className="eyebrow">Email</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Send us a note.</h2>
            <p className="mt-3 leading-7 text-zinc-400">Your email app will open with a new message. No information is submitted through this website.</p>
            <a className="button-primary mt-6" href="mailto:hello@growthwithai.com">Email GrowthWithAI <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
