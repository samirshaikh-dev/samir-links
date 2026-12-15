/**
 * Single source of truth for site content, links, socials, theme, and SEO.
 * Edit this file to update all visible content without touching component code.
 */
const WHATSAPP_NUMBER = "918320927182";
const WHATSAPP_MESSAGE =
  "Hi Samir, I found your link and I'd like to discuss a project.";
const WHATSAPP_CTA_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const siteConfig = {
  siteUrl: "https://samir-links.vercel.app",

  profile: {
    name: "Samir Shaikh",
    initials: "S",
    title: "AI Backend Engineer & Full Stack Developer",
    valueProposition: "I build AI agents, RAG systems and scalable backends.",
    proofLine: "3 production systems shipped",
    avatar: "/images/avatar.svg",
    avatarAlt: "Samir Shaikh",
    availability: {
      enabled: true,
      label: "Available for projects",
    },
  },

  primaryCta: {
    label: "Let's talk on WhatsApp",
    url: WHATSAPP_CTA_URL,
    icon: "whatsapp",
    secondary: {
      label: "Email me",
      url: "mailto:shaikh.samir.work@gmail.com",
      icon: "email",
    },
  },

  stickyCta: {
    enabled: true,
    label: "Let's talk",
    url: WHATSAPP_CTA_URL,
    icon: "whatsapp",
  },

  quickLinks: [
    {
      id: "portfolio",
      label: "Portfolio",
      url: "https://samir-portfolio-dev.vercel.app",
      icon: "globe",
      visible: true,
    },
    {
      id: "resume",
      label: "Résumé",
      url: "https://samir-portfolio-dev.vercel.app/resume",
      icon: "file-text",
      visible: true,
    },
  ],

  moreLinks: {
    title: "More Links",
    items: [
      {
        id: "linkedin",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/samirshaikh-dev/",
        icon: "linkedin",
        visible: true,
      },
      {
        id: "github",
        label: "GitHub",
        url: "https://github.com/samirshaikh-dev",
        icon: "github",
        visible: true,
      },
      {
        id: "blog",
        label: "Blog",
        url: "https://samir-portfolio-dev.vercel.app/blog",
        icon: "book-open",
        visible: true,
      },
    ],
  },

  socials: [
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/samirshaikh-dev",
      icon: "github",
      visible: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/samirshaikh-dev/",
      icon: "linkedin",
      visible: true,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      url: `https://wa.me/${WHATSAPP_NUMBER}`,
      icon: "whatsapp",
      visible: true,
    },
    {
      id: "email",
      label: "Email",
      url: "mailto:shaikh.samir.work@gmail.com",
      icon: "email",
      visible: true,
    },
  ],

  analytics: {
    vercel: false,
  },

  seo: {
    title: "Samir Shaikh — AI Backend Engineer & Full Stack Developer",
    description:
      "I build AI agents, RAG systems and scalable backends. Explore selected work, portfolio, and direct contact links.",
    ogImage: "/images/og-image.svg",
  },
};
