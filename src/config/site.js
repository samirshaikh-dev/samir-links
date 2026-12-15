/**
 * Single source of truth for site content, links, socials, theme, and SEO.
 * Edit this file to update all visible content without touching component code.
 */
const WHATSAPP_NUMBER = "918320927182";
const WHATSAPP_MESSAGE =
  "Hey Samir! I came across your profile and would love to chat about a project.";
const WHATSAPP_CTA_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const siteConfig = {
  siteUrl: "https://samir-links.vercel.app",

  profile: {
    name: "Samir Shaikh",
    initials: "SS",
    avatarUrl: "", // Optional: drop a photo into /public/images/avatar.jpg and set "/images/avatar.jpg"
    title: "I build software that solves real problems.",
    valueProposition:
      "Full-Stack Engineer focused on backend systems, application architecture and AI-powered products.",
  },

  primaryCta: {
    prompt: "Have a project? Fastest reply on WhatsApp.",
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

  stickyFooter: {
    enabled: true,
    backgroundColor: "rgba(42, 6, 13, 0.86)",
    borderColor: "rgba(226, 185, 75, 0.38)",
    buttons: [
      {
        id: "call",
        label: "Call",
        ariaLabel: "Call Samir Shaikh",
        icon: "phone",
        variant: "secondary",
        backgroundColor: "rgba(90, 15, 27, 0.72)",
        borderColor: "rgba(245, 208, 97, 0.45)",
        textColor: "#FFF8EC",
        url: `tel:+${WHATSAPP_NUMBER}`,
      },
      {
        id: "whatsapp",
        label: "WhatsApp",
        ariaLabel: "Message Samir Shaikh on WhatsApp",
        icon: "whatsapp",
        variant: "primary",
        backgroundColor: "linear-gradient(135deg, #F5D061 0%, #D4A12A 100%)",
        borderColor: "rgba(255, 238, 173, 0.65)",
        textColor: "#3B0811",
        url: WHATSAPP_CTA_URL,
      },
      {
        id: "email",
        label: "Email",
        ariaLabel: "Email Samir Shaikh",
        icon: "email",
        variant: "secondary",
        backgroundColor: "rgba(90, 15, 27, 0.72)",
        borderColor: "rgba(245, 208, 97, 0.45)",
        textColor: "#FFF8EC",
        url: "mailto:shaikh.samir.work@gmail.com",
      },
    ],
  },

  quickLinks: [
    {
      id: "portfolio",
      label: "Portfolio",
      url: "https://samir-portfolio-dev.vercel.app",
      icon: "globe",
      featured: true,
      visible: true,
    },
    {
      id: "resume",
      label: "Résumé",
      url: "https://drive.google.com/file/d/1XNNQZJmrzxvNIhsyFKMKOlQ96MTcQVnv/view?usp=drive_link",
      icon: "file-text",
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
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/samirshaikh-dev/",
      icon: "linkedin",
      visible: true,
    },
  ],

  moreLinks: {
    title: "More",
    items: [
      {
        id: "blog",
        label: "Blog",
        url: "https://samir-portfolio-dev.vercel.app/blog",
        icon: "book-open",
        visible: true,
      },
      {
        id: "instagram",
        label: "Instagram",
        url: "https://www.instagram.com/",
        icon: "instagram",
        visible: true,
      },
    ],
  },

  footer: {
    location: "India · Remote worldwide",
    year: 2026,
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
    {
      id: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/",
      icon: "instagram",
      visible: true,
    },
  ],

  analytics: {
    vercel: false,
  },

  seo: {
    title: "Samir Shaikh — AI Backend Engineer & Full Stack Developer",
    description:
      "I build AI agents, RAG systems & scalable backends for startups. Explore my portfolio, résumé, and direct contact links.",
    ogImage: "",
  },
};
