/**
 * Builds Next.js Metadata from siteConfig.
 */
export function buildSiteMetadata(config) {
  const { seo, siteUrl, profile } = config;
  const title = seo?.title || `${profile.name} — Links`;
  const description = seo?.description || profile.bio;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title,
      description,
      url: siteUrl,
      siteName: profile.name,
      type: "website",
      images: seo?.ogImage ? [{ url: seo.ogImage }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: seo?.ogImage ? [seo.ogImage] : [],
    },
  };
}
