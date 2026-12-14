import type { MetadataRoute } from "next";

const SITE_URL = "https://krafenio.duckdns.org";

/**
 * Generates https://krafenio.duckdns.org/robots.txt
 * These crawler rules are not a substitute for server-side authentication.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/login",
          "/portal",
          "/portal/",
          "/workspace",
          "/workspace/",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
