import { TactileLink } from "@/components/motion/MotionReveal";
import { SiteIcon } from "@/lib/icons";
import { getLinkProps } from "@/lib/links";

export function StickyFooter({ config }) {
  if (!config?.enabled || !config.buttons?.length) {
    return null;
  }

  return (
    <div
      className="sticky-footer-bar"
      style={{
        backgroundColor: config.backgroundColor,
        borderTopColor: config.borderColor,
      }}
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="sticky-footer-inner">
        {config.buttons.map((button) => {
          const isPrimary = button.variant === "primary" || button.id === "whatsapp";
          return (
            <TactileLink
              key={button.id}
              {...getLinkProps(button.url)}
              aria-label={button.ariaLabel || button.label}
              className={`sticky-footer-btn${isPrimary ? " sticky-footer-btn--gold cta-primary" : ""}`}
              style={{
                background: button.backgroundColor,
                borderColor: button.borderColor,
                color: button.textColor,
              }}
            >
              <SiteIcon name={button.icon} className="sticky-footer-icon" />
              <span className="sticky-footer-label">{button.label}</span>
            </TactileLink>
          );
        })}
      </div>
    </div>
  );
}
