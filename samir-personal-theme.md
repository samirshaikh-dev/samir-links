# Samir's Personal Theme

This document summarizes the visual language already used across Samir's portfolio. It is a practical styling reference, not a proposal for a redesign.

## Theme at a glance

**Editorial, high-contrast, technical, and content-first.** The visual identity pairs warm paper-like light surfaces and near-black dark surfaces with a restrained electric-lime accent. Typography and real project or activity content carry the hierarchy; decoration stays purposeful.

The palette and token definitions live in [`app/globals.css`](./app/globals.css), with the detailed color reference in [`portfolio-theme.md`](./portfolio-theme.md). Follow those sources rather than introducing a parallel palette.

## Color palette

| Role | Light theme | Dark theme | Use |
|---|---|---|---|
| Page background | `#F7F8F2` | `#0A0A0A` | Main canvas |
| Primary text | `#0A0A0A` | `#F7F8F2` | Headings and key content |
| Secondary text | `#5F6368` | `#A8ADA0` | Supporting copy |
| Muted text | `#5F6368` | `#75797E` | Labels and metadata |
| Primary border | `#D9DDD2` | `rgba(184, 255, 0, 0.25)` | Cards and section separators |
| Secondary border | `#C8CCC0` | `rgba(184, 255, 0, 0.4)` | Stronger separation |
| Footer surface | `#EFF1E8` | `#050505` | Footer and transition panels |
| Hover surface | `#EAECE2` | `rgba(184, 255, 0, 0.08)` | Interactive hover feedback |
| Card surface | `#FFFFFF` | `#0E0E0E` | Card interiors |
| Brand accent | `#B8FF00` | `#B8FF00` | Active states, small highlights, selected badges |

Primary actions invert with the theme: near-black with warm-white text in light mode, and lime with near-black text in dark mode. Lime is an accent, not a large background or body-text color on the light surface.

## Tokens and theme behavior

- Use semantic Tailwind classes such as `bg-background`, `text-foreground`, `text-text-secondary`, `border-border-primary`, `bg-hover-bg`, and `bg-primary`.
- These classes resolve through CSS custom properties, so `.dark` can swap the palette without component-specific color logic.
- Avoid hardcoded hex values and generic `bg-white` / `bg-black` in components. Use a raw color only for a documented, intentional exception.
- Dark mode is class-based and managed with `next-themes`.
- Status colors (success, error, and informational states) may use semantic state colors; they are separate from the brand accent.

## Typography

- **Geist Sans:** default interface, navigation, headings, and body copy.
- **Geist Mono:** code and technical metadata where a code-like treatment improves scanning.
- **Playfair Display:** restrained editorial display use, rather than a second general-purpose UI font.
- Keep a clear scale: prominent page/section headings, readable body copy, then smaller metadata labels. Use uppercase and wide tracking sparingly.
- Rich blog and project content uses the custom `.prose` styles in `app/globals.css`; do not rely on unmodified typography-plugin defaults.

Font variables are defined in [`lib/fonts.ts`](./lib/fonts.ts).

## Layout and component styling

- Prefer open, editorial sections with clear alignment, deliberate whitespace, and subtle dividers over wrapping every piece of content in a card.
- Bento-style grids are part of the portfolio identity when they organize real project, GitHub, or capability information; do not use them as a decorative template.
- Use responsive, mobile-first layouts. Let columns, content widths, and navigation adapt at breakpoints rather than shrinking a desktop composition.
- When a card is useful, use the shared semantic border and surface tokens, moderate rounding, and restrained elevation. Avoid nested cards and repetitive identical panels.
- Use rounded pills for compact tags or controls when their role calls for it; not every button or container needs a pill shape.
- Keep hover and focus feedback legible and purposeful. Prefer color, underline, border, or subtle shadow changes over gratuitous motion.
- Maintain readable contrast, visible keyboard focus, and comfortable text sizes in both themes.

## Accent and effects

Electric lime marks active or high-salience details: a small status dot, selected state, badge, active contents indicator, or dark-mode action. Avoid using it everywhere or combining it with unrelated neon colors.

The visual language is not a generic AI/SaaS gradient style:

- Avoid decorative gradient text, random glow effects, floating blobs, and excessive glassmorphism.
- Do not add shadows, blur, or animation unless they clarify hierarchy or communicate interaction.
- Keep transitions short and functional; respect reduced-motion preferences.
- Favor real project imagery and meaningful data over stock-like decoration.

## Applying the theme

Before styling a new page or component:

1. Reuse the semantic tokens and existing component patterns.
2. Keep the content and primary action visually clear.
3. Check light and dark states, mobile layout, hover, keyboard focus, and reduced motion.
4. Add a new color or visual effect only when it has a clear role and fits the established identity.

For detailed token values, consult [`portfolio-theme.md`](./portfolio-theme.md). For the broader design-system notes, see [`docs/design.md`](./docs/design.md), while checking implementation values against `app/globals.css` if they disagree.

## Referenced install guide

[`code-review-install-guide.txt`](./code-review-install-guide.txt) explains Code Review Graph setup and AI-agent integrations. It is a tooling guide rather than a design reference, so it does not define this palette or styling language.
