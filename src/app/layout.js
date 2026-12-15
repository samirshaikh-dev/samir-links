import "./globals.css";
import { StickyFooter } from "@/components/layout/StickyFooter";
import { siteConfig } from "@/config/site";
import { buildSiteMetadata } from "@/lib/metadata";
import { buildPersonJsonLd } from "@/lib/seo";

export const metadata = buildSiteMetadata(siteConfig);

export default function RootLayout({ children }) {
  const jsonLd = buildPersonJsonLd(siteConfig);

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[var(--bg)] text-[var(--ink)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <StickyFooter config={siteConfig.stickyFooter} />
      </body>
    </html>
  );
}
