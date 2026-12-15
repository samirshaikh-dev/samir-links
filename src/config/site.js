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
    initials: "SS",
    avatarUrl: "", // Optional: drop a photo into /public/images/avatar.jpg and set "/images/avatar.jpg"
    title: "AI Backend Engineer & Full Stack Developer",
    valueProposition:
      "I build AI agents, RAG systems & scalable backends for startups.",
    proofPoint: "3+ production AI systems shipped · Python, Next.js & LangGraph",
  },

  primaryCta: {
    prompt: "Have a project? Fastest reply on WhatsApp.",
    responsePromise: "Usually replies within a few hours",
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
        id: "email",
        label: "Email",
        ariaLabel: "Email Samir Shaikh",
        icon: "email",
        backgroundColor: "rgba(122, 22, 38, 0.72)",
        borderColor: "rgba(245, 208, 97, 0.42)",
        textColor: "#FFF8EC",
        url: "mailto:shaikh.samir.work@gmail.com",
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
    {
      id: "github",
      label: "GitHub",
      subtitle: "@samirshaikh-dev",
      url: "https://github.com/samirshaikh-dev",
      icon: "github",
      visible: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      subtitle: "/in/samirshaikh-dev",
      url: "https://www.linkedin.com/in/samirshaikh-dev/",
      icon: "linkedin",
      visible: true,
    },
  ],

  moreLinks: {
    title: "Writing",
    items: [
      {
        id: "blog",
        label: "Engineering Notes",
        description: "Articles on AI agents, RAG & backend architecture",
        url: "https://samir-portfolio-dev.vercel.app/blog",
        icon: "book-open",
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
