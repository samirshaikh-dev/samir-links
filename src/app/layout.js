import "./globals.css";
import { StickyFooter } from "@/components/layout/StickyFooter";
import { siteConfig } from "@/config/site";
import { buildSiteMetadata } from "@/lib/metadata";

export const metadata = buildSiteMetadata(siteConfig);

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[var(--bg)] text-[var(--ink)]">
        {children}
        <StickyFooter config={siteConfig.stickyFooter} />
      </body>
    </html>
  );
}
