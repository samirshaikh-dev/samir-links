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
      <main className="mx-auto grid w-full max-w-[480px] flex-1 grid-cols-1 gap-3.5 px-5 pb-12 pt-8 sm:pt-12 md:max-w-[780px] md:grid-cols-6 md:pt-14">
        <ProfileHeader profile={siteConfig.profile} />

        <PrimaryCta cta={siteConfig.primaryCta} />

        <QuickLinks links={siteConfig.quickLinks} />

        <LinkSection
          id="more-links"
          title={siteConfig.moreLinks.title}
          items={siteConfig.moreLinks.items}
          delayMs={140}
        />

        <SocialRow socials={siteConfig.socials} />

        <Footer name={siteConfig.profile.name} />
      </main>

      <StickyCtaBar cta={siteConfig.stickyCta} />
    </>
  );
}
