export const SITE_URL =
  process.env.SITE_URL?.trim().replace(/\/+$/, "") || "";

export const GOOGLE_SEARCH_CONSOLE_KEY =
  process.env.GOOGLE_SEARCH_CONSOLE_KEY?.trim() || "";

/**
 * Long-tail search keywords and conversational voice queries for SEO & AEO.
 */
export const LONGTAIL_KEYWORDS = [
  "hire full-stack engineer for AI startup",
  "freelance AI backend developer India",
  "scalable backend architecture consultant",
  "Next.js and Python AI product engineer",
  "custom RAG pipeline and AI agent developer",
  "remote full-stack software engineer for hire",
  "Samir Shaikh software engineer portfolio",
];

export const VOICE_QUERIES = [
  "Who can build an AI-powered backend for my startup",
  "Find a full-stack engineer specializing in backend architecture",
  "How to hire Samir Shaikh for a software project",
  "Best freelance AI and Next.js developer in India",
  "Software engineer who builds RAG systems and AI agents",
];

/**
 * SEO configuration and JSON-LD structured data helpers.
 */
export const seoConfig = {
  title: "Samir Shaikh - Full-Stack Engineer & AI Systems Architect",
  description:
    "I build software that solves real problems. Full-Stack Engineer focused on backend systems, application architecture, and AI-powered products.",
  ogImage: "/logo.png",
  verification: GOOGLE_SEARCH_CONSOLE_KEY
    ? { google: GOOGLE_SEARCH_CONSOLE_KEY }
    : undefined,
  keywords: [
    "Samir Shaikh",
    "Full-Stack Engineer",
    "AI Backend Engineer",
    "Backend Systems",
    "Application Architecture",
    "AI-Powered Products",
    "Next.js Developer",
    ...LONGTAIL_KEYWORDS,
    ...VOICE_QUERIES,
  ],
};

/**
 * Builds Schema.org Person JSON-LD from siteConfig.
 */
export function buildPersonJsonLd(config) {
  const { profile, siteUrl, quickLinks = [], moreLinks, primaryCta } = config;

  const sameAs = [
    ...quickLinks.filter((item) => item.visible && item.url).map((item) => item.url),
    ...(moreLinks?.items || [])
      .filter((item) => item.visible && item.url)
      .map((item) => item.url),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    jobTitle: "Full-Stack Engineer",
    description: profile.valueProposition || seoConfig.description,
    email: primaryCta?.secondary?.url?.replace("mailto:", ""),
    sameAs: Array.from(new Set(sameAs)),
  };
}
