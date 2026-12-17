import { siteConfig } from "@/config/site";

export default function manifest() {
  return {
    name: siteConfig.seo.title,
    short_name: siteConfig.profile.name,
    description: siteConfig.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F7F8F2",
    theme_color: "#F7F8F2",
    icons: [
      {
        src: "/logo.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
