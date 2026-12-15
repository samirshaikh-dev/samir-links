# Design Spec: Personal Link-in-Bio Website

**Owner:** Samir Shaikh
**Status:** Draft v1 (15 Dec 2026)
**Principles:** premium, minimal, user-friendly, mobile-first, conversion-focused

## 1. Design Decisions

| Topic | Decision |
|---|---|
| Theme | **Dark maroon & champagne gold glassmorphism.** |
| Look | Deep velvety maroon background with radial ambient depth, frosted-glass maroon cards, warm ivory text, champagne gold borders and accent |
| Primary audience | Clients and founders (freelance). Recruiters are the secondary audience. *(Default until confirmed.)* |
| Primary action | WhatsApp with a prefilled message |
| Layout | Single centred column, mobile-first |

## 2. Color Palette

| Token | Value | Use |
|---|---|---|
| `--bg` | `#26070D` | Page background (deep maroon with radial gold/burgundy ambient gradients) |
| `--surface` | `rgba(74, 12, 23, 0.62)` | Frosted-glass cards and secondary buttons (`backdrop-filter: blur(16px)`) |
| `--surface-subtle` | `rgba(90, 15, 27, 0.75)` | Subtle elevated glass surface |
| `--ink` | `#FFF8EC` | Headings and primary text (warm champagne ivory) |
| `--muted` | `#DEC7A4` | Secondary text and descriptions (warm muted gold) |
| `--line` | `rgba(212, 175, 55, 0.28)` | Champagne-gold hairline borders |
| `--line-hover` | `rgba(245, 208, 97, 0.55)` | Hover/active gold border |
| `--accent` | `#E5B842` | Primary CTA gold fill (`linear-gradient(135deg, #F5D061 0%, #D4A12A 100%)`) |
| `--accent-hover` | `#F5D061` | Luminous gold hover state |
| `--accent-ink` | `#3B0811` | Deep maroon text on gold CTA |
| `--accent-soft` | `rgba(212, 175, 55, 0.16)` | Soft gold glass tint for icon tiles |
| `--success` | `#22C55E` | Availability dot |

Rules:
- Gold accent is reserved for the primary CTA, Email action, icon tiles, and hairline borders.
- Text contrast meets WCAG AA (4.5:1 or better) against both maroon glass and gold fills.
- Glassmorphism depth uses `backdrop-filter: blur(16px) saturate(150%)`, dark maroon outer shadows, and subtle top-edge golden inner highlights (`inset 0 1px 0 rgba(255, 224, 150, 0.16)`).

## 3. Typography

- **Font:** Geist or Inter, one family only.
- **Name:** 26-28px, weight 650, tight letter spacing (-0.02em).
- **Title/tagline:** 15px, weight 500, muted.
- **Body/bio:** 15px, line height 1.55.
- **Link label:** 16px, weight 600.
- **Link description:** 13px, muted.
- **Small caps labels (section titles):** 12px, uppercase, letter spacing 0.08em, muted.

## 4. Layout and Spacing

- **Container:** max width 480px, centred, 20px side padding on mobile.
- **Design target:** 360x640 first, then scale up. On desktop the column stays narrow and centred on the ivory background.
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48px.
- **Radius:** 16px for cards and buttons, 999px for pills and avatar.
- **Borders:** 1px `--line`. Glass shadow: `0 8px 32px rgba(15, 2, 5, 0.36), inset 0 1px 0 rgba(255, 224, 150, 0.16)`.
- **Tap targets:** at least 48px high, with 12px gaps between links.

## 5. Page Structure (top to bottom)

1. **Identity block**
   - Avatar, 88px, round, thin white ring.
   - Name and title ("AI Backend Engineer & Full Stack Developer").
   - Availability pill with a green dot: "Available for projects".
2. **Value proposition**
   - One line: "I build AI agents, RAG systems and scalable backends."
3. **Primary CTA (above the fold)**
   - Full-width accent button: "Let's talk on WhatsApp" (prefilled message).
   - Secondary outline button: "Email me".
4. **Quick links (2-column tiles)**
   - Portfolio and Résumé, each with an icon and a short label.
5. **More links (slim rows)**
   - LinkedIn, GitHub, Blog.
6. **Social icon row**
   - GitHub, LinkedIn, WhatsApp, Email.
7. **Sticky Footer (`StickyFooter`)**
   - Fixed 3-button action bar (`Call`, `WhatsApp`, `Email`) rendered in `layout.js`.

Link cap: 7-8 total. Fewer choices get more clicks.

## 6. Components

**Primary button:** gold gradient fill (`#F5D061` to `#D4A12A`), deep maroon text (`#3B0811`), 48px high, 14px radius, icon on the left, golden glass shadow.

**Secondary button:** translucent maroon glass (`--surface`), 1px gold `--line` border, warm ivory text (`--ink`).

**Link card:** translucent maroon glass (`--surface`), 1px gold `--line` border, `backdrop-filter: blur(16px)`, 16px-20px radius, icon (`--accent-soft` square) + label + optional description + right arrow. Hover lifts 1px and brightens the gold border.

**Availability pill:** `--accent-soft` or light green background, 13px text, pulsing green dot (static for reduced motion).

**Sticky bottom action bar (`StickyFooter`):** fixed to the bottom on all screen sizes (`z-index: 50`), translucent maroon glass (`rgba(90, 15, 27, 0.82)`), `backdrop-filter: blur(16px) saturate(160%)`, champagne-gold top border, and three equal-width pill buttons (`Call`, `WhatsApp`, `Email`) centred inside a `max-width: 480px` container. Body includes `110px + env(safe-area-inset-bottom)` bottom padding so content is never covered.

## 7. Interaction and Motion

- Page load: sections fade up with a short stagger (200-300ms total).
- Press: scale to 0.98 for 100ms.
- Hover (desktop): 1px lift and slightly stronger border.
- Focus: visible 2px accent outline with 2px offset.
- `prefers-reduced-motion`: disable all animation.

## 8. Conversion Rules

- One primary action per screen. The accent colour is used once above the fold.
- A prefilled WhatsApp message lowers friction, e.g. "Hi Samir, I found your link and I'd like to discuss a project."
- A short proof line near the top (optional): "3 production systems shipped".
- Case-study cards show outcomes, not just names.
- The sticky CTA keeps the action in reach while scrolling.
- External links open in a new tab; email opens the mail app.

## 9. Responsive Behavior

| Width | Behavior |
|---|---|
| 320-480px | Full-width column, 20px padding |
| 481-768px | Column stays at 480px, centred |
| 769px+ | Same column, larger top spacing, background stays deep maroon with ambient radial depth |

## 10. Accessibility

- Semantic HTML (`main`, `h1`, `nav`, `ul`).
- All images have alt text; icon-only links have `aria-label`.
- Full keyboard navigation with visible focus.
- Contrast of at least 4.5:1 for text.
- Touch targets of at least 48px.

## 11. Assets Needed

- Avatar photo (square, at least 400x400px).
- Favicon (initials "S" on indigo).
- Open Graph image, 1200x630 (ivory background, name and title).
- Optional: short proof line text.

## 12. Open Items

- Confirm the final avatar photo.
- Optional: short proof line text.