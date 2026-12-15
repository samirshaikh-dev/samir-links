import { SiteIcon } from "@/lib/icons";
import { getLinkProps, getVisibleItems } from "@/lib/links";

export function QuickLinks({ links }) {
  const visibleLinks = getVisibleItems(links);
  if (visibleLinks.length === 0) return null;

  return (
    <section
      aria-label="Quick links"
      className="stagger-section"
      style={{ animationDelay: "80ms" }}
    >
      <ul className="grid grid-cols-2 gap-3">
        {visibleLinks.map((item) => (
          <li key={item.id}>
            <a
              {...getLinkProps(item.url)}
              className="interactive-surface group flex min-h-[56px] items-center justify-between gap-2 rounded-[16px] border border-[var(--line)] bg-[var(--surface)] px-3.5 py-3 shadow-[var(--shadow-card)]"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <SiteIcon name={item.icon} className="h-[18px] w-[18px]" />
                </span>
                <span className="truncate text-[15px] font-semibold text-[var(--ink)]">
                  {item.label}
                </span>
              </span>
              <SiteIcon
                name="arrow-up-right"
                className="h-4 w-4 shrink-0 text-[var(--muted)] transition-colors group-hover:text-[var(--ink)]"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
