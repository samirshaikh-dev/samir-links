import { RevealItem, RevealList, TactileLink } from "@/components/motion/MotionReveal";
import { SiteIcon } from "@/lib/icons";
import { getLinkProps, getVisibleItems } from "@/lib/links";

export function QuickLinks({ links, delay = 0.1 }) {
  const visibleLinks = getVisibleItems(links);
  if (visibleLinks.length === 0) return null;

  return (
    <section aria-label="Quick links" className="md:col-span-6">
      <RevealList delay={delay} className="grid h-full grid-cols-2 gap-3">
        {visibleLinks.map((item) => (
          <RevealItem key={item.id} className="flex">
            <TactileLink
              {...getLinkProps(item.url)}
              className={`group flex w-full flex-col justify-between gap-2.5 rounded-2xl border bg-card p-3.5 transition-colors duration-150 hover:border-border-secondary hover:bg-hover-bg sm:p-4 ${
                item.featured ? "border-border-secondary" : "border-border-primary"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                    item.featured
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border-primary bg-background text-foreground"
                  }`}
                >
                  <SiteIcon name={item.icon} className="h-[18px] w-[18px]" />
                </span>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border-primary bg-background text-text-muted transition-colors duration-150 group-hover:border-border-secondary group-hover:text-foreground">
                  <SiteIcon name="arrow-up-right" className="h-3.5 w-3.5" />
                </span>
              </div>

              <div>
                <span className="block text-[15px] font-semibold leading-snug text-foreground sm:text-[16px]">
                  {item.label}
                </span>
                {item.subtitle ? (
                  <span className="mt-0.5 block text-[13px] leading-snug text-text-secondary sm:text-[14px]">
                    {item.subtitle}
                  </span>
                ) : null}
              </div>
            </TactileLink>
          </RevealItem>
        ))}
      </RevealList>
    </section>
  );
}
