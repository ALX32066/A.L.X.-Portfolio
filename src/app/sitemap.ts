import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://alx-digital.vercel.app";
  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-22"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
