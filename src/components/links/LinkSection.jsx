import { FadeUp, RevealItem, RevealList } from "@/components/motion/MotionReveal";
import { getVisibleItems } from "@/lib/links";
import { LinkCard } from "./LinkCard";

export function LinkSection({ id, title, items, delay = 0.34 }) {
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
      className="md:col-span-6"
    >
      {title ? (
        <FadeUp delay={delay - 0.04}>
          <h2
            id={`section-${id}`}
            className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-muted md:whitespace-nowrap"
          >
            {title}
          </h2>
        </FadeUp>
      ) : null}
      <RevealList delay={delay} className={`grid grid-cols-1 gap-3.5 ${gridColsClass}`}>
        {visibleItems.map((link) => (
          <RevealItem key={link.id} className="flex">
            <LinkCard link={link} />
          </RevealItem>
        ))}
      </RevealList>
    </section>
  );
}
