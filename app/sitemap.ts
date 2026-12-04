import type { MetadataRoute } from "next";
import { localePath, locales, pageSlugs } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://batumaccess.com";
  const now = new Date();
  const publicRoutes = locales.flatMap((locale) => [
    localePath(locale.key),
    ...pageSlugs.map((slug) => localePath(locale.key, slug))
  ]);

  const extraRoutes = ["/pricing/", "/terms/"];

  return [...publicRoutes, ...extraRoutes].map((route) => ({
    // keep the trailing slash so sitemap URLs match the canonical tags (next.config trailingSlash: true)
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route.includes("seo-hub") ? "daily" : "weekly",
    priority: route === "/" ? 1 : route.includes("products") ? 0.9 : 0.75
  }));
}
