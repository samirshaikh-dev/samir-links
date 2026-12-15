/**
 * Builds Next.js Metadata from siteConfig.
 */
export function buildSiteMetadata(config) {
  const { seo, siteUrl, profile } = config;
  const title = seo?.title || `${profile.name} - Links`;
  const description = seo?.description || profile.valueProposition;
  const customImages = seo?.ogImage ? [{ url: seo.ogImage }] : undefined;

  return {
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
    title,
    description,
    ...(seo?.keywords?.length ? { keywords: seo.keywords } : {}),
    ...(seo?.verification ? { verification: seo.verification } : {}),
    icons: {
      icon: "/logo.png",
      shortcut: "/logo.png",
      apple: "/logo.png",
    },
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title,
      description,
      ...(siteUrl ? { url: siteUrl } : {}),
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
