import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";

const SITE_URL = (process.env.APP_URL || "https://krafenio.duckdns.org").replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPages = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/industries", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/case-studies", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/careers", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  const pageEntries: MetadataRoute.Sitemap = publicPages.map(
    ({ path, priority, changeFrequency }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency,
      priority,
    }),
  );

  const caseStudyEntries: MetadataRoute.Sitemap = caseStudies.map((study) => ({
    url: `${SITE_URL}/case-studies/${study.slug}`,
    changeFrequency: "yearly",
    priority: 0.65,
  }));

  return [...pageEntries, ...caseStudyEntries];
}
