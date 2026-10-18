import type { MetadataRoute } from "next";
import { exampleList, guideList } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://growthwithai.pages.dev";
  const routes = [
    "",
    "/seo",
    "/ai-search",
    "/aso",
    "/performance",
    "/cro",
    "/ux",
    "/content",
    "/tools",
    "/labs",
    "/guides",
    "/examples",
    "/resources",
    "/about",
    "/contact",
    ...guideList.map((guide) => `/guides/${guide.slug}`),
    ...exampleList.map((example) => `/examples/${example.slug}`),
  ];

  return routes.map((route) => ({
    url: route ? `${baseUrl}${route}/` : baseUrl,
    lastModified: new Date("2026-10-07T00:00:00.000Z"),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
