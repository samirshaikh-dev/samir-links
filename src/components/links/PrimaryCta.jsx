import { SiteIcon } from "@/lib/icons";
import { getLinkProps } from "@/lib/links";

export function PrimaryCta({ cta }) {
  if (!cta) return null;

  const primaryProps = getLinkProps(cta.url);
  const secondaryProps = cta.secondary ? getLinkProps(cta.secondary.url) : null;

  return (
    <div
      id="primary-cta"
      className="stagger-section flex flex-col gap-3"
      style={{ animationDelay: "40ms" }}
    >
      <a
        {...primaryProps}
        className="cta-primary flex h-14 w-full items-center justify-center gap-2.5 rounded-[16px] bg-[var(--accent)] px-5 text-[16px] font-semibold text-[var(--accent-ink)]"
      >
        <SiteIcon name={cta.icon} className="h-5 w-5 shrink-0" />
        <span>{cta.label}</span>
      </a>

      {cta.secondary && secondaryProps ? (
        <a
          {...secondaryProps}
          className="interactive-surface flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[16px] border border-[var(--line)] bg-[var(--surface)] px-5 text-[15px] font-semibold text-[var(--ink)] shadow-[var(--shadow-card)]"
        >
          <SiteIcon name={cta.secondary.icon} className="h-4 w-4 shrink-0 text-[var(--muted)]" />
          <span>{cta.secondary.label}</span>
        </a>
      ) : null}
    </div>
  );
}
