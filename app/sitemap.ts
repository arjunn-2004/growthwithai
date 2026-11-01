import type { MetadataRoute } from "next";
import { exampleList, guideList } from "@/lib/site";
import { seoTopicSlugs } from "@/lib/seo-topics";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://growthwithai.pages.dev";

  const staticRoutes = [
    "",
    "/seo",
    "/ai-search",
    "/aso",
    "/performance",
    "/cro",
    "/ux",
    "/content",
    "/guides",
    "/examples",
    "/resources",
    "/about",
    "/contact",
  ];

  const staticPages = staticRoutes.map((route) => ({
    url: route ? `${baseUrl}${route}/` : `${baseUrl}/`,
    lastModified: new Date("2026-10-24T00:00:00.000Z"),
  }));

  const seoTopicPages = seoTopicSlugs.map((slug) => ({
    url: `${baseUrl}/seo/${slug}/`,
    lastModified: new Date("2026-10-24T00:00:00.000Z"),
  }));

  const guidePages = guideList.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}/`,
    lastModified: new Date("2026-10-24T00:00:00.000Z"),
  }));

  const examplePages = exampleList.map((example) => ({
    url: `${baseUrl}/examples/${example.slug}/`,
    lastModified: new Date("2026-10-24T00:00:00.000Z"),
  }));

  return [
    ...staticPages,
    ...seoTopicPages,
    ...guidePages,
    ...examplePages,
  ];
}