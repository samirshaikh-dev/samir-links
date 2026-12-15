# Design Spec: Personal Link-in-Bio Website

**Owner:** Samir Shaikh
**Status:** Draft v1 (15 Dec 2026)
**Principles:** premium, minimal, user-friendly, mobile-first, conversion-focused

## 1. Design Decisions

| Topic | Decision |
|---|---|
| Theme | **Light only. No black or dark theme.** |
| Look | Warm ivory background, white cards, deep ink text, one accent colour |
| Primary audience | Clients and founders (freelance). Recruiters are the secondary audience. *(Default until confirmed.)* |
| Primary action | WhatsApp with a prefilled message |
| Layout | Single centred column, mobile-first |

## 2. Color Palette

| Token | Value | Use |
|---|---|---|
| `--bg` | `#FAF8F5` | Page background (warm ivory) |
| `--surface` | `#FFFFFF` | Cards and link buttons |
| `--ink` | `#14151A` | Headings and primary text |
| `--muted` | `#6B6F7B` | Secondary text and descriptions |
| `--line` | `#ECE8E1` | Hairline borders |
| `--accent` | `#4F46E5` | Primary CTA (indigo), one use per screen |
| `--accent-ink` | `#FFFFFF` | Text on accent |
| `--accent-soft` | `#EEF0FF` | Accent tint for badges and hover |
| `--success` | `#16A34A` | Availability dot |

Rules:
- The accent is reserved for the main action and small highlights. Everything else stays neutral.
- Text contrast meets WCAG AA (4.5:1 or better).
- No gradients, no dark mode. Soft shadows only.

**Alternatives (swap by changing tokens):** cool white + blue (`#2563EB`), or sand + terracotta (`#C2552D`).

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
- **Borders:** 1px `--line`. Shadow: `0 1px 2px rgba(20,21,26,0.04), 0 8px 24px rgba(20,21,26,0.05)`.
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
7. **Footer**
   - Small muted text: name and year.

Link cap: 7-8 total. Fewer choices get more clicks.

## 6. Components

**Primary button:** accent fill, white text, 56px high, 16px radius, icon on the left, subtle shadow.

**Secondary button:** white fill, 1px line border, ink text.

**Link card:** white, 1px border, 16px radius, icon (36px tinted square) + label + optional description + right arrow. Hover or press lifts 1px and darkens the border.

**Availability pill:** `--accent-soft` or light green background, 13px text, pulsing green dot (static for reduced motion).

**Sticky bottom bar (mobile):** appears after the user scrolls past the first CTA. Contains one button: "Let's talk". Hidden when the top CTA is visible.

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
| 769px+ | Same column, larger top spacing, background stays ivory |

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

- Confirm the accent: indigo (default), blue or terracotta.
- Confirm the main audience: clients (default) or recruiters.
- Provide the avatar photo.
- Decide whether to show the proof line and the sticky bar.