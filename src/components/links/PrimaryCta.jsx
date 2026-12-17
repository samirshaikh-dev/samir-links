import { TactileLink } from "@/components/motion/MotionReveal";
import { SiteIcon } from "@/lib/icons";
import { getLinkProps } from "@/lib/links";

export function PrimaryCta({ cta }) {
  if (!cta) return null;

  const primaryProps = getLinkProps(cta.url);
  const secondaryProps = cta.secondary ? getLinkProps(cta.secondary.url) : null;

  return (
    <section
      id="primary-cta"
      aria-label="Start a project"
      className="flex flex-col justify-between gap-4 rounded-2xl border border-border-primary bg-card p-5"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        {cta.prompt ? (
          <p className="text-[15px] font-semibold leading-snug text-foreground">
            {cta.prompt}
          </p>
        ) : null}
        {cta.responsePromise ? (
          <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-text-secondary">
            <SiteIcon name="clock" className="h-3.5 w-3.5 shrink-0 text-text-muted" />
            <span>{cta.responsePromise}</span>
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <TactileLink
          {...primaryProps}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-primary bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition-opacity duration-150 hover:opacity-90"
        >
          <SiteIcon name={cta.icon} className="h-[18px] w-[18px] shrink-0" />
          <span>{cta.label}</span>
        </TactileLink>

        {cta.secondary && secondaryProps ? (
          <TactileLink
            {...secondaryProps}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-border-secondary bg-transparent px-5 text-[14px] font-semibold text-foreground transition-colors duration-150 hover:bg-hover-bg sm:w-auto sm:min-w-[140px]"
          >
            <SiteIcon
              name={cta.secondary.icon}
              className="h-4 w-4 shrink-0 text-text-secondary"
            />
            <span>{cta.secondary.label}</span>
          </TactileLink>
        ) : null}
      </div>
    </section>
  );
}
