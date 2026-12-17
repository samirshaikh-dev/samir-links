# Design Spec: Personal Link-in-Bio Website

**Owner:** Samir Shaikh
**Status:** Updated (17 Dec 2026)
**Principles:** editorial, high-contrast, technical, content-first, mobile-first, conversion-focused
**Theme Reference:** [`samir-personal-theme.md`](./samir-personal-theme.md)

## 1. Design Decisions

| Topic | Decision |
|---|---|
| Theme | **Editorial high-contrast light & dark theme with electric-lime accent.** |
| Look | Warm paper-like light surfaces (`#F7F8F2`) and near-black dark surfaces (`#0A0A0A`), crisp card interiors, semantic borders, and restrained electric-lime (`#B8FF00`) highlights |
| Theme switching | Class-based `.dark` synced with `prefers-color-scheme` via inline head script in `src/app/layout.js` |
| Primary audience | Clients and founders (freelance). Recruiters are the secondary audience. |
| Primary action | WhatsApp with a prefilled message |
| Layout | Single centred column on mobile (`480px`), expanding to a 6-column grid (`780px`) on `md+` |

## 2. Color Palette

Tokens are defined in `src/app/globals.css` (`:root` and `.dark`) and exposed to Tailwind CSS v4 via `@theme inline`:

| Token | Light (`:root`) | Dark (`.dark`) | Use |
|---|---|---|---|
| `--background` | `#f7f8f2` | `#0a0a0a` | Page background |
| `--foreground` | `#0a0a0a` | `#f7f8f2` | Headings and primary text |
| `--text-secondary` | `#5f6368` | `#a8ada0` | Supporting copy |
| `--text-muted` | `#5f6368` | `#75797e` | Labels and metadata |
| `--border-primary` | `#d9ddd2` | `rgba(184, 255, 0, 0.25)` | Cards and section separators |
| `--border-secondary` | `#c8ccc0` | `rgba(184, 255, 0, 0.4)` | Stronger separation and hover borders |
| `--footer-bg` | `#eff1e8` | `#050505` | Sticky footer bar surface |
| `--hover-bg` | `#eaece2` | `rgba(184, 255, 0, 0.08)` | Interactive hover feedback |
| `--card` | `#ffffff` | `#0e0e0e` | Card and secondary button interiors |
| `--accent` | `#b8ff00` | `#b8ff00` | Brand accent for active/high-salience details |
| `--primary` | `#0a0a0a` | `#b8ff00` | Primary action fill |
| `--primary-foreground` | `#f7f8f2` | `#0a0a0a` | Primary action text |

Rules:
- Components consume semantic Tailwind utilities (`bg-background`, `text-foreground`, `text-text-secondary`, `text-text-muted`, `border-border-primary`, `border-border-secondary`, `bg-card`, `bg-hover-bg`, `bg-footer-bg`, `bg-primary`, `text-primary-foreground`) rather than hardcoded hex values or `bg-white`/`bg-black`.
- Primary actions invert with the theme: near-black (`#0A0A0A`) with warm-white (`#F7F8F2`) text in light mode, and electric lime (`#B8FF00`) with near-black (`#0A0A0A`) text in dark mode. Lime is not used as a large background or body-text color on light surfaces.
- No decorative gradient text, ambient radial blobs, glow/shimmer animations, or `backdrop-filter` glassmorphism.

## 3. Typography

Font variables are defined in `src/lib/fonts.js` via `next/font/google`:
- **Geist Sans (`--font-sans`):** default interface, headings (`h1`), CTA prompts, link labels, and descriptions.
- **Geist Mono (`--font-mono`):** section labels, footer metadata, and initials badge.
- **Playfair Display (`--font-serif`):** loaded for restrained editorial display use where needed.

Scale:
- **Name (`h1`):** `24px` (`28px` on `sm+`), weight `700`, tight letter spacing (`-0.02em`).
- **Title statement (`profile.title`):** `19px` (`21px` on `sm+`), weight `600`, line height `1.35`, letter spacing (`-0.01em`).
- **CTA prompt:** `15px`, weight `600`.
- **Link label:** `15-16px`, weight `600`.
- **Link description:** `14px`, `text-text-secondary`.
- **Section titles (`h2`) & footer:** `12px` (`text-xs`), `font-mono`, `text-text-muted` (section headings use uppercase `0.08em` tracking and `md:whitespace-nowrap`).

## 4. Layout and Spacing

- **Container:** `max-w-[480px]` centered on mobile (`px-5`), expanding to `md:max-w-[780px] md:grid-cols-6` with `gap-4`.
- **Radius:** `16px` (`rounded-2xl`) for cards, `12px` (`rounded-xl`) for buttons and icon tiles, `9999px` (`rounded-full`) for avatar, arrow circles, and sticky footer pills.
- **Borders:** `1px` `border-border-primary` (`border-border-secondary` for featured cards, hover states, and secondary buttons).
- **Tap targets:** `48px`+ height on buttons (`h-12` / `min-h-[48px]`), `72px` min-height on row link cards (`min-h-[72px]`).

## 5. Page Structure (top to bottom)

1. **Identity block (`ProfileHeader`)**
   - Avatar (`64px` / `72px` round) with image or `font-mono` initials badge (`SS`).
   - Name (`h1`: "Samir Shaikh").
   - Title statement (`profile.title`: "I build software that solves real problems.") positioned below the avatar/name row.
2. **Primary CTA (`PrimaryCta`)**
   - Prompt line ("Have a project? Fastest reply on WhatsApp.").
   - Primary inverted button: "Let's talk on WhatsApp" (prefilled message).
   - Secondary outline button: "Email me".
3. **Quick links (`QuickLinks`, 2-column grid)**
   - Portfolio (featured), Résumé, GitHub, LinkedIn.
4. **More links (`LinkSection`)**
   - Section heading ("More") + responsive card grid (Blog, Instagram).
5. **Footer (`Footer`)**
   - Monospace copyright and location line (`© 2026 Samir Shaikh · India · Remote worldwide`).
6. **Sticky Footer (`StickyFooter`)**
   - Fixed 3-button action bar (`Call`, `WhatsApp`, `Email`) rendered in `src/app/layout.js`.

## 6. Components

**Primary button:** `bg-primary text-primary-foreground`, `1px` `border-primary`, `48px` height, `12px` radius, `hover:opacity-90`.

**Secondary button:** transparent fill, `1px` `border-border-secondary`, `text-foreground`, `min-h-[48px]`, `12px` radius, `hover:bg-hover-bg`.

**Link card / Quick link tile:** `bg-card`, `1px` `border-border-primary` (`border-border-secondary` when `featured`), `rounded-2xl`, icon tile (`border-border-primary bg-background text-foreground`, or `border-primary bg-primary text-primary-foreground` for featured), label, optional description, and arrow circle. Hover updates surface (`bg-hover-bg`) and border (`border-border-secondary`).

**Sticky bottom action bar (`StickyFooter`):** fixed to the bottom (`z-50`), `bg-footer-bg`, `border-t border-border-primary`, containing three pill buttons (`Call`, `WhatsApp`, `Email`) inside a `max-width: 480px` grid. Secondary pills use `bg-card border-border-primary text-foreground`; the primary pill (`WhatsApp`) uses `bg-primary border-primary text-primary-foreground`. `body` includes `calc(110px + env(safe-area-inset-bottom))` bottom padding so content is never covered.

## 7. Interaction and Motion

- **Page load:** short fade-up (`opacity: 0 -> 1`, `y: 6 -> 0`, `200ms`, `40ms` stagger) via `MotionReveal`.
- **Hover:** `150ms` color, border, and opacity transitions via CSS (`hover:bg-hover-bg`, `hover:border-border-secondary`, `hover:opacity-90`).
- **Press:** subtle `scale(0.99)` (`100ms`) on `TactileLink` and `scale(0.985)` on `.sticky-footer-btn`.
- **Focus:** visible `2px solid var(--primary)` outline with `2px` offset (`:focus-visible`).
- **`prefers-reduced-motion`:** `MotionConfig reducedMotion="user"`, CSS `0.01ms` duration clamp with transform resets, and automatic Lenis smooth-scroll teardown.

## 8. Conversion Rules

- One primary action per screen (`WhatsApp`), reinforced by the sticky contact bar.
- Prefilled WhatsApp message lowers friction ("Hey Samir! I came across your profile and would love to chat about a project.").
- External links open in a new tab (`rel="noopener noreferrer"`); `mailto:` and `tel:` open native apps.

## 9. Responsive Behavior

| Width | Behavior |
|---|---|
| 320-480px | Single centered column (`max-w-[480px]`), `20px` side padding |
| 481-768px | Centered column (`480px`) up to `md`, expanding at `768px` (`md:max-w-[780px] md:grid-cols-6`) |
| 769px+ | 6-column layout grid (`max-w-[780px]`), larger top spacing (`md:pt-14`) |

## 10. Accessibility

- Semantic HTML (`main`, `header`, `section`, `h1`, `h2`, `ul`, `footer`).
- All images have alt text; icon-only/action links have `aria-label` when needed; decorative icons use `aria-hidden="true"`.
- Full keyboard navigation with high-contrast `:focus-visible` outlines in both light and dark themes.
- Contrast meets WCAG 2.2 AA in both light and dark palettes.
- Touch targets of at least `48px`.

## 11. Assets

- Optional avatar photo in `/public/images/avatar.jpg` (falls back to `SS` initials badge).
- Favicon / app icon (`/logo.png`) referenced in `src/lib/metadata.js` and `src/app/manifest.js`.
