import "./globals.css";
import { StickyFooter } from "@/components/layout/StickyFooter";
import { MotionProvider } from "@/components/motion/MotionReveal";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { siteConfig } from "@/config/site";
import { buildSiteMetadata } from "@/lib/metadata";
import { buildSeoGraphJsonLd } from "@/lib/seo";

export const metadata = buildSiteMetadata(siteConfig);

export default function RootLayout({ children }) {
  const jsonLd = buildSeoGraphJsonLd(siteConfig);

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[var(--bg)] text-[var(--ink)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        <MotionProvider>
          {children}
          <StickyFooter config={siteConfig.stickyFooter} />
        </MotionProvider>
      </body>
    </html>
  );
}
