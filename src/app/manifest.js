import { siteConfig } from "@/config/site";

export default function manifest() {
  return {
    name: siteConfig.seo.title,
    short_name: siteConfig.profile.name,
    description: siteConfig.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#26070d",
    theme_color: "#26070d",
    icons: [
      {
        src: "/logo.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
