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
  },

  primaryCta: {
    eyebrow: "Start a project",
    note: "Fastest reply on WhatsApp",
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
    backgroundColor: "rgba(90, 15, 27, 0.82)",
    borderColor: "rgba(212, 175, 55, 0.35)",
    buttons: [
      {
        id: "call",
        label: "Call",
        ariaLabel: "Call Samir Shaikh",
        icon: "phone",
        backgroundColor: "rgba(122, 22, 38, 0.72)",
        borderColor: "rgba(212, 175, 55, 0.38)",
        textColor: "#FFF8EC",
        url: `tel:+${WHATSAPP_NUMBER}`,
      },
      {
        id: "whatsapp",
        label: "WhatsApp",
        ariaLabel: "Message Samir Shaikh on WhatsApp",
        icon: "whatsapp",
        backgroundColor: "rgba(140, 28, 46, 0.78)",
        borderColor: "rgba(226, 185, 75, 0.55)",
        textColor: "#FFF8EC",
        url: WHATSAPP_CTA_URL,
      },
      {
        id: "quote",
        label: "Quote",
        ariaLabel: "Request a project quote via email",
        icon: "file-text",
        backgroundColor: "linear-gradient(135deg, #F5D061 0%, #D4A12A 100%)",
        borderColor: "rgba(255, 238, 173, 0.65)",
        textColor: "#4A0B15",
        url: "mailto:shaikh.samir.work@gmail.com?subject=Project%20Quote%20Request",
      },
    ],
  },

  quickLinks: [
    {
      id: "portfolio",
      label: "Portfolio",
      subtitle: "Case studies & work",
      url: "https://samir-portfolio-dev.vercel.app",
      icon: "globe",
      visible: true,
    },
    {
      id: "resume",
      label: "Résumé",
      subtitle: "Experience & stack",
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
        description: "/in/samirshaikh-dev",
        url: "https://www.linkedin.com/in/samirshaikh-dev/",
        icon: "linkedin",
        visible: true,
      },
      {
        id: "github",
        label: "GitHub",
        description: "@samirshaikh-dev",
        url: "https://github.com/samirshaikh-dev",
        icon: "github",
        visible: true,
      },
      {
        id: "blog",
        label: "Blog",
        description: "Engineering notes",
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
      "I build AI agents, RAG systems and scalable backends. Explore my portfolio, résumé, and direct contact links.",
    ogImage: "/images/og-image.svg",
  },
};
