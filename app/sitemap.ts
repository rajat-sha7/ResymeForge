import type { MetadataRoute } from "next";
import { insights } from "./insights/data";
import { absoluteUrl } from "./lib/site";

const latestInsight = insights.reduce((max, p) => (p.date > max ? p.date : max), insights[0]?.date ?? "");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/builder"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/toolbox"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/insights"), lastModified: latestInsight ? new Date(latestInsight) : now, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/about"), lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    ...insights.map((p) => ({
      url: absoluteUrl(`/insights/${p.slug}`),
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
