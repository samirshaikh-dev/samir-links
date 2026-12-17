import { TactileLink } from "@/components/motion/MotionReveal";
import { SiteIcon } from "@/lib/icons";
import { getLinkProps } from "@/lib/links";

export function LinkCard({ link }) {
  const linkProps = getLinkProps(link.url);
  const subtitle = link.description;

  return (
    <TactileLink
      {...linkProps}
      className="group flex h-full min-h-[72px] w-full items-center justify-between gap-3 rounded-2xl border border-border-primary bg-card p-4 transition-colors duration-150 hover:border-border-secondary hover:bg-hover-bg"
    >
      <span className="flex min-w-0 items-center gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-primary bg-background text-foreground">
          <SiteIcon name={link.icon} className="h-5 w-5" />
        </span>

        <span className="flex min-w-0 flex-col">
          <span className="truncate text-[16px] font-semibold leading-snug text-foreground">
            {link.label}
          </span>
          {subtitle ? (
            <span className="mt-0.5 text-[14px] leading-snug text-text-secondary">
              {subtitle}
            </span>
          ) : null}
        </span>
      </span>

      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border-primary bg-background text-text-muted transition-colors duration-150 group-hover:border-border-secondary group-hover:text-foreground">
        <SiteIcon name="arrow-up-right" className="h-4 w-4" />
      </span>
    </TactileLink>
  );
}
