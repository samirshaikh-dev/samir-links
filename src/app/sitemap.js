import { SITE_URL } from "@/lib/seo";

export default function sitemap() {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
