import type { Metadata } from "next";
import "./globals.css";
import "./neo-brutalist-theme.css";
import "./growth-intro.css";
import { BackgroundEffects } from "@/components/background-effects";
import { SiteHeader } from "@/components/site-header";
import { JsonLd, SiteFooter } from "@/components/site-shell";
import { CursorGlow } from "@/components/cursor-glow";
import { ReadingProgress } from "@/components/reading-progress";
import { SiteScrollbar } from "@/components/site-scrollbar";
import { GrowthIntro } from "@/components/growth-intro";
import { siteConfig } from "@/lib/site";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Digital Optimization Guides & Tools`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  
  verification: {
  google: "mtKCPy8QL8OAvtAhQFwtKVZfp04N5R9QqVybW5pf4dE",
  },
  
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
    title: siteConfig.name,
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
    title: siteConfig.name,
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
    logo: `${siteConfig.url}/growthwithai-logo.png`,
    url: siteConfig.url,
    email: siteConfig.email,
    description: siteConfig.description,
  };

  return (
    <html
      lang="en"
      data-theme="black"
      suppressHydrationWarning
      className="bg-[#09090b] text-[#f4efe8] antialiased"
    >
      <body id="site-scroll-content" className="min-h-screen bg-[#09090b] text-[#f4efe8]">
        <GrowthIntro />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-695VKV6CBK"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-695VKV6CBK');
          `}
        </Script>
        <Script id="theme-preference" strategy="beforeInteractive">
          {`try { const theme = localStorage.getItem("growthwithai-theme"); document.documentElement.dataset.theme = theme === "yellow" ? "yellow" : "black"; } catch (error) { console.error("Unable to read the saved theme preference.", error); document.documentElement.dataset.theme = "black"; }`}
        </Script>
        <JsonLd data={websiteSchema} />
        <JsonLd data={organizationSchema} />
        <ReadingProgress />
        <CursorGlow />
        <SiteScrollbar />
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
