import "./globals.css";
import { StickyFooter } from "@/components/layout/StickyFooter";
import { MotionProvider } from "@/components/motion/MotionReveal";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { siteConfig } from "@/config/site";
import { geistMono, geistSans, playfairDisplay } from "@/lib/fonts";
import { buildSiteMetadata } from "@/lib/metadata";
import { buildSeoGraphJsonLd } from "@/lib/seo";

export const metadata = buildSiteMetadata(siteConfig);

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F8F2" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
};

const themeScript = `(function(){try{var m=window.matchMedia('(prefers-color-scheme: dark)');var apply=function(d){document.documentElement.classList.toggle('dark',d);};apply(m.matches);m.addEventListener('change',function(e){apply(e.matches);});}catch(e){}})();`;

export default function RootLayout({ children }) {
  const jsonLd = buildSeoGraphJsonLd(siteConfig);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-background font-sans text-foreground">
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
