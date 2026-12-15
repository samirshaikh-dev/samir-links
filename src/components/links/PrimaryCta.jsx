import { SiteIcon } from "@/lib/icons";
import { getLinkProps } from "@/lib/links";

export function PrimaryCta({ cta }) {
  if (!cta) return null;

  const primaryProps = getLinkProps(cta.url);
  const secondaryProps = cta.secondary ? getLinkProps(cta.secondary.url) : null;

  return (
    <div
      id="primary-cta"
      className="bento-card stagger-section flex flex-col justify-between gap-4 rounded-[20px] p-5 md:col-span-2"
      style={{ animationDelay: "40ms" }}
    >
      <div>
        {cta.eyebrow ? (
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
            {cta.eyebrow}
          </p>
        ) : null}
        {cta.note ? (
          <p className="mt-1 text-[14px] font-medium leading-snug text-[var(--ink)]">
            {cta.note}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2.5">
        <a
          {...primaryProps}
          className="cta-primary flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-[var(--accent)] px-4 text-[15px] font-semibold text-[var(--accent-ink)]"
        >
          <SiteIcon name={cta.icon} className="h-[18px] w-[18px] shrink-0" />
          <span>{cta.label}</span>
        </a>

        {cta.secondary && secondaryProps ? (
          <a
            {...secondaryProps}
            className="interactive-surface flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] px-4 text-[14px] font-semibold text-[var(--ink)]"
          >
            <SiteIcon
              name={cta.secondary.icon}
              className="h-4 w-4 shrink-0 text-[var(--muted)]"
            />
            <span>{cta.secondary.label}</span>
          </a>
        ) : null}
      </div>
    </div>
  );
}
