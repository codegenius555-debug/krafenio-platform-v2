import type { MetadataRoute } from "next";

const SITE_URL = (process.env.APP_URL || "https://krafenio.duckdns.org").replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/login", "/portal", "/portal/", "/workspace", "/workspace/", "/unauthorized"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
