import { Footer } from "@/components/layout/Footer";
import { LinkSection } from "@/components/links/LinkSection";
import { PrimaryCta } from "@/components/links/PrimaryCta";
import { QuickLinks } from "@/components/links/QuickLinks";
import { StickyCtaBar } from "@/components/links/StickyCtaBar";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { SocialRow } from "@/components/socials/SocialRow";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col gap-6 px-5 pb-12 pt-10 sm:pt-14 md:pt-16">
        <ProfileHeader profile={siteConfig.profile} />

        <PrimaryCta cta={siteConfig.primaryCta} />

        <QuickLinks links={siteConfig.quickLinks} />

        <LinkSection
          id="more-links"
          title={siteConfig.moreLinks.title}
          items={siteConfig.moreLinks.items}
          variant="slim"
          delayMs={120}
        />

        <SocialRow socials={siteConfig.socials} />

        <Footer name={siteConfig.profile.name} />
      </main>

      <StickyCtaBar cta={siteConfig.stickyCta} />
    </>
  );
}
