import type { MetadataRoute } from "next";
import { PUBLIC_LEGAL_UPDATED_ISO } from "@/constants/appInfo";
import { ALL_GUIDES } from "@/constants/guides";

const PUBLIC_PATHS = ["", "/panduan", "/about", "/privacy-policy", "/terms", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.axiova.my.id")
    .trim()
    .replace(/\/+$/, "");

  const staticEntries: MetadataRoute.Sitemap = PUBLIC_PATHS.map((route) => ({
    url: route === "" ? `${baseUrl}/` : `${baseUrl}${route}`,
    lastModified: route === "" ? new Date() : PUBLIC_LEGAL_UPDATED_ISO,
    changeFrequency: route === "" || route === "/panduan" ? "daily" : "monthly",
    priority:
      route === "" ? 1.0 : route === "/panduan" ? 0.9 : route === "/about" ? 0.8 : 0.7,
  }));

  const guideEntries: MetadataRoute.Sitemap = ALL_GUIDES.map((guide) => ({
    url: `${baseUrl}/panduan/${guide.slug}`,
    lastModified: guide.updatedIso,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...guideEntries];
}
