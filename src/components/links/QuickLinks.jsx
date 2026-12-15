import { SiteIcon } from "@/lib/icons";
import { getLinkProps, getVisibleItems } from "@/lib/links";

export function QuickLinks({ links }) {
  const visibleLinks = getVisibleItems(links);
  if (visibleLinks.length === 0) return null;

  return (
    <section
      aria-label="Quick links"
      className="stagger-section md:col-span-6"
      style={{ animationDelay: "80ms" }}
    >
      <ul className="grid h-full grid-cols-2 gap-3.5">
        {visibleLinks.map((item) => (
          <li key={item.id} className="flex">
            <a
              {...getLinkProps(item.url)}
              className="bento-card interactive-surface group flex w-full flex-col justify-between gap-3 rounded-[20px] p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <SiteIcon name={item.icon} className="h-5 w-5" />
                </span>
                <SiteIcon
                  name="arrow-up-right"
                  className="h-4 w-4 shrink-0 text-[var(--muted)] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--ink)]"
                />
              </div>

              <div>
                <span className="block text-[16px] font-semibold leading-snug text-[var(--ink)]">
                  {item.label}
                </span>
                {item.subtitle ? (
                  <span className="mt-0.5 block text-[13px] text-[var(--muted)]">
                    {item.subtitle}
                  </span>
                ) : null}
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
