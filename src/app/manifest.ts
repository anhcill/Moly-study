import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/seo/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.tagline,
    short_name: SITE_CONFIG.name,
    description: SITE_CONFIG.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#011337",
    lang: "vi",
  };
}
