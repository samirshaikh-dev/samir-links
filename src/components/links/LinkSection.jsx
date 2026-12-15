import { getVisibleItems } from "@/lib/links";
import { LinkCard } from "./LinkCard";

export function LinkSection({ id, title, items, delayMs = 170 }) {
  const visibleItems = getVisibleItems(items);
  if (visibleItems.length === 0) return null;

  const gridColsClass =
    visibleItems.length === 1
      ? "sm:grid-cols-1"
      : visibleItems.length === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-3";

  return (
    <section
      aria-labelledby={title ? `section-${id}` : undefined}
      className="stagger-section md:col-span-6"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {title ? (
        <h2
          id={`section-${id}`}
          className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--muted)] md:whitespace-nowrap"
        >
          {title}
        </h2>
      ) : null}
      <ul className={`grid grid-cols-1 gap-3.5 ${gridColsClass}`}>
        {visibleItems.map((link) => (
          <li key={link.id} className="flex">
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
    </section>
  );
}
