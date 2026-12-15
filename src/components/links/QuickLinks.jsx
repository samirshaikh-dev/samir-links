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
              className={`bento-card interactive-surface group flex w-full flex-col justify-between gap-2.5 rounded-[18px] p-3.5 hover:bg-[var(--surface-subtle)] sm:p-4 ${
                item.featured
                  ? "border-[var(--line-hover)] bg-[linear-gradient(135deg,rgba(212,175,55,0.14)_0%,rgba(74,12,23,0.68)_70%)]"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-hover)] transition-transform duration-150 group-hover:scale-105">
                  <SiteIcon name={item.icon} className="h-[18px] w-[18px]" />
                </span>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)]/40 text-[var(--muted)] transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-[var(--line-hover)] group-hover:text-[var(--ink)]">
                  <SiteIcon name="arrow-up-right" className="h-3.5 w-3.5" />
                </span>
              </div>

              <div>
                <span className="block text-[15px] font-semibold leading-snug text-[var(--ink)] sm:text-[16px]">
                  {item.label}
                </span>
                {item.subtitle ? (
                  <span className="mt-0.5 block text-[13px] leading-snug text-[var(--muted)] sm:text-[14px]">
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
