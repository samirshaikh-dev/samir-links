/**
 * SEO configuration and JSON-LD structured data helpers.
 */
export const seoConfig = {
  title: "Samir Shaikh — Full-Stack Engineer & AI Systems Architect",
  description:
    "I build software that solves real problems. Full-Stack Engineer focused on backend systems, application architecture, and AI-powered products.",
  ogImage: "",
  keywords: [
    "Samir Shaikh",
    "Full-Stack Engineer",
    "AI Backend Engineer",
    "Backend Systems",
    "Application Architecture",
    "AI-Powered Products",
    "Next.js Developer",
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
