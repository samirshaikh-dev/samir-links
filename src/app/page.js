import { Footer } from "@/components/layout/Footer";
import { LinkSection } from "@/components/links/LinkSection";
import { PrimaryCta } from "@/components/links/PrimaryCta";
import { QuickLinks } from "@/components/links/QuickLinks";
import { FadeUp } from "@/components/motion/MotionReveal";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <main className="mx-auto grid w-full max-w-[480px] flex-1 grid-cols-1 gap-4 px-5 pb-12 pt-8 sm:pt-12 md:max-w-[780px] md:grid-cols-6 md:pt-14">
      <FadeUp delay={0} className="md:col-span-6">
        <ProfileHeader profile={siteConfig.profile} />
      </FadeUp>

      <FadeUp delay={0.05} className="md:col-span-6">
        <PrimaryCta cta={siteConfig.primaryCta} />
      </FadeUp>

      <FadeUp delay={0.1} className="md:col-span-6">
        <QuickLinks links={siteConfig.quickLinks} />
      </FadeUp>

      <FadeUp delay={0.15} className="md:col-span-6">
        <LinkSection
          id="more-links"
          title={siteConfig.moreLinks.title}
          items={siteConfig.moreLinks.items}
        />
      </FadeUp>

      <FadeUp delay={0.2} className="md:col-span-6">
        <Footer
          name={siteConfig.profile.name}
          location={siteConfig.footer?.location}
          year={siteConfig.footer?.year}
        />
      </FadeUp>
    </main>
  );
}
