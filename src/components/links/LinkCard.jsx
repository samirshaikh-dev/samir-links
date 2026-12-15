import { SiteIcon } from "@/lib/icons";
import { getLinkProps } from "@/lib/links";

export function LinkCard({ link, variant = "card" }) {
  const linkProps = getLinkProps(link.url);
  const subtitle = link.outcome || link.description;
  const isSlim = variant === "slim";

  return (
    <a
      {...linkProps}
      className={`interactive-surface group flex w-full items-center justify-between gap-3 rounded-[16px] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-card)] ${
        isSlim ? "min-h-[52px] px-4 py-3" : "min-h-[64px] px-4 py-3.5"
      }`}
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--accent-soft)] text-[var(--accent)]">
          <SiteIcon name={link.icon} className="h-[18px] w-[18px]" />
        </span>

        <span className="flex min-w-0 flex-col">
          <span className="truncate text-[16px] font-semibold leading-snug text-[var(--ink)]">
            {link.label}
          </span>
          {subtitle ? (
            <span className="truncate text-[13px] leading-snug text-[var(--muted)]">
              {subtitle}
            </span>
          ) : null}
        </span>
      </span>

      <SiteIcon
        name="arrow-up-right"
        className="h-4 w-4 shrink-0 text-[var(--muted)] transition-colors group-hover:text-[var(--ink)]"
      />
    </a>
  );
}
