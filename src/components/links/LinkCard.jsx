import { TactileLink } from "@/components/motion/MotionReveal";
import { SiteIcon } from "@/lib/icons";
import { getLinkProps } from "@/lib/links";

export function LinkCard({ link }) {
  const linkProps = getLinkProps(link.url);
  const subtitle = link.outcome || link.description;

  return (
    <TactileLink
      {...linkProps}
      className="bento-card interactive-surface group flex h-full min-h-[72px] w-full items-center justify-between gap-3 rounded-[16px] p-4"
    >
      <span className="flex min-w-0 items-center gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-hover)] transition-transform duration-150 group-hover:scale-105">
          <SiteIcon name={link.icon} className="h-5 w-5" />
        </span>

        <span className="flex min-w-0 flex-col">
          <span className="truncate text-[16px] font-semibold leading-snug text-[var(--ink)]">
            {link.label}
          </span>
          {subtitle ? (
            <span className="mt-0.5 text-[14px] leading-snug text-[var(--muted)]">
              {subtitle}
            </span>
          ) : null}
        </span>
      </span>

      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)]/40 text-[var(--muted)] transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-[var(--line-hover)] group-hover:text-[var(--ink)]">
        <SiteIcon name="arrow-up-right" className="h-4 w-4" />
      </span>
    </TactileLink>
  );
}
