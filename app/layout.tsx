import type { Metadata } from "next";
import "./globals.css";
import { BackgroundEffects } from "@/components/background-effects";
import { JsonLd, SiteFooter, SiteHeader } from "@/components/site-shell";
import { CursorGlow } from "@/components/cursor-glow";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Digital Optimization Guides & Tools`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    siteConfig.description,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "SEO",
    "AEO",
    "GEO",
    "ASO",
    "performance optimization",
    "CRO",
    "UX",
    "content strategy",
    "LLM visibility",
  ],
  openGraph: {
    title: "GrowthWithAI",
    description:
      siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [{ url: siteConfig.defaultImage, width: 1200, height: 630, alt: "GrowthWithAI brand preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GrowthWithAI",
    description:
      siteConfig.description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en-US",
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    description: siteConfig.description,
  };

  return (
    <html lang="en" className="bg-[#09090b] text-[#f4efe8] antialiased">
      <body className="min-h-screen bg-[#09090b] text-[#f4efe8]">
        <JsonLd data={websiteSchema} />
        <JsonLd data={organizationSchema} />
        <CursorGlow />
        <div className="site-backdrop min-h-screen">
          <BackgroundEffects />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
