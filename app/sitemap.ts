import type { MetadataRoute } from "next";
import { PUBLIC_LEGAL_UPDATED_ISO } from "@/constants/appInfo";

const PUBLIC_PATHS = ["", "/about", "/privacy-policy", "/terms", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://axiova.my.id")
    .trim()
    .replace(/\/+$/, "");

  return PUBLIC_PATHS.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: PUBLIC_LEGAL_UPDATED_ISO,
    changeFrequency: route === "" ? "daily" : "monthly",
    priority: route === "" ? 1.0 : route === "/about" ? 0.8 : 0.7,
  }));
}
