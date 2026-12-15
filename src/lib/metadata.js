/**
 * Builds Next.js Metadata from siteConfig.
 */
export function buildSiteMetadata(config) {
  const { seo, siteUrl, profile } = config;
  const title = seo?.title || `${profile.name} - Links`;
  const description = seo?.description || profile.valueProposition;
  const customImages = seo?.ogImage ? [{ url: seo.ogImage }] : undefined;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    ...(seo?.keywords?.length ? { keywords: seo.keywords } : {}),
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title,
      description,
      url: siteUrl,
      siteName: profile.name,
      type: "website",
      ...(customImages ? { images: customImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(seo?.ogImage ? { images: [seo.ogImage] } : {}),
    },
  };
}
