import { SiteIcon } from "@/lib/icons";
import { getLinkProps, getVisibleItems } from "@/lib/links";

export function SocialRow({ socials }) {
  const visibleSocials = getVisibleItems(socials);
  if (visibleSocials.length === 0) return null;

  return (
    <nav
      aria-label="Social links"
      className="stagger-section flex justify-center pt-1 md:col-span-6"
      style={{ animationDelay: "180ms" }}
    >
      <ul className="flex items-center gap-3">
        {visibleSocials.map((social) => (
          <li key={social.id}>
            <a
              {...getLinkProps(social.url)}
              aria-label={social.label}
              className="interactive-surface flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-[var(--shadow-card)]"
            >
              <SiteIcon name={social.icon} className="h-5 w-5" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
