import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://a-l-x-portfolio.vercel.app";
  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
