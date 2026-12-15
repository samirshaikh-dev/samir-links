# Requirements: Personal Link-in-Bio Website

**Owner:** Samir Shaikh
**Repo name (suggested):** `samir-links`
**Status:** Draft v1 (15 Dec 2026)

## 1. Goal

A single-page, link-in-bio website (Linktree-style) that gathers all of Samir's professional profiles in one place. It is fully customizable, built with Next.js, and deployed on Vercel.

## 2. Users

- **Visitors:** recruiters, founders, clients and peers who open the link from a social bio, resume, email signature or QR code.
- **Owner:** Samir, who edits links and profile details without touching component code.

## 3. Functional Requirements

### 3.1 Profile header
- FR-1: Show avatar, name, title/tagline and a short bio.
- FR-2: Show an availability badge (e.g. "Available for freelance / full-time").

### 3.2 Links
- FR-3: Show a vertical list of link buttons, each with an icon, label and optional description.
- FR-4: Links open in a new tab (`rel="noopener noreferrer"`); `mailto:` links open the mail client.
- FR-5: Support link groups/sections (e.g. "Work with me", "Projects", "Writing").
- FR-6: Support highlighting a featured link (e.g. Portfolio, Resume).
- FR-7: Links can be hidden or reordered by editing config only.

### 3.3 Social icons
- FR-8: Show a compact row of social icons: GitHub, LinkedIn, WhatsApp, Email, plus optional X, Instagram and YouTube.

### 3.4 Customization
- FR-9: All content (profile, links, socials, theme, SEO) lives in a single config file, `config/site.js`.
- FR-10: Theme is configurable (accent colour, background, button style) and supports dark and light modes, with a toggle and default to the system preference.
- FR-11: Avatar is replaceable by dropping a file into `/public`.

### 3.5 SEO and sharing
- FR-12: Page title, meta description, canonical URL and Open Graph / Twitter card tags are generated from the config.
- FR-13: Provide a favicon and a social share image.

### 3.6 Analytics (optional)
- FR-14: Optional Vercel Analytics, toggled by config.

## 4. Non-Functional Requirements

- NFR-1: **Performance:** Lighthouse 95+ on mobile; no layout shift; no unnecessary client JavaScript.
- NFR-2: **Responsive:** mobile-first; single centred column of about 480-600px on all screen sizes.
- NFR-3: **Accessibility:** semantic HTML, keyboard navigable, visible focus states, sufficient colour contrast, alt text on images.
- NFR-4: **Maintainability:** plain JavaScript, minimal dependencies, no database or backend.
- NFR-5: **Privacy:** no personal data beyond what the owner puts in the config. Do not publish a phone number or address unless explicitly added.
- NFR-6: **Hosting cost:** runs on the Vercel free (Hobby) tier.

## 5. Tech Stack

| Area | Choice |
|---|---|
| Framework | Next.js (App Router), React 19 |
| Language | JavaScript |
| Styling | Plain CSS with CSS variables |
| Icons | `react-icons` |
| Hosting | Vercel |
| Source control | GitHub |

## 6. Initial Content (from existing portfolio)

- **Name:** Samir Shaikh
- **Title:** AI Backend Engineer and Full Stack Developer
- **Portfolio:** https://samir-portfolio-dev.vercel.app
- **GitHub:** https://github.com/samirshaikh-dev
- **LinkedIn:** https://www.linkedin.com/in/samirshaikh-dev/
- **Email:** shaikh.samir.work@gmail.com
- **WhatsApp:** https://wa.me/918320927182
- **Suggested link sections:**
  - Portfolio, Resume, Projects, Blog
  - Hire me, Let's talk
  - Featured case studies: Sahara Tyre, EVENTIFY, WhatsApp Campaign Platform

## 7. Project Structure

```
samir-links/
├── app/
│   ├── layout.js        # metadata, fonts, theme script
│   ├── page.js          # renders profile + links
│   └── globals.css      # theme variables and styles
├── config/
│   └── site.js          # all editable content
├── public/              # avatar, favicon, OG image
├── package.json
└── README.md
```

## 8. Deployment Plan

1. Create the GitHub repo `samir-links` and push the code.
2. Import the repo in Vercel (framework auto-detected as Next.js).
3. Deploy; the default URL is `samir-links.vercel.app`.
4. Optional: add a custom domain in Vercel, then update `siteUrl` in the config.

## 9. Acceptance Criteria

- [ ] Editing only `config/site.js` changes every visible link, label and the theme.
- [ ] Production build (`npm run build`) passes with no errors.
- [ ] Renders correctly at 360px, 768px and 1440px widths.
- [ ] Dark/light mode works and persists across reloads.
- [ ] Every link works and opens correctly.
- [ ] Link previews show the right title, description and image when shared.
- [ ] Deployed to a public Vercel URL.

## 10. Out of Scope (v1)

- Admin dashboard or CMS
- Login or user accounts
- Per-link click analytics with a database
- Multiple pages or a blog (these stay on the main portfolio)

## 11. Open Questions

- Which avatar or photo should be used?
- Should WhatsApp be public, or should visitors use email only?
- Preferred look: dark minimal (matching the portfolio's `#0A0A0A`) or something different?
- Any extra profiles to add, such as X, Instagram, YouTube, Fiverr/Upwork or Peerlist?
- Custom domain planned?