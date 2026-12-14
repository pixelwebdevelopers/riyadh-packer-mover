import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { getPublishedDistrictSlugs } from "@/data/districtsData";
import { ROUTES_DATA } from "@/data/routesData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.baseUrl;
  const now = new Date();

  // Core canonical site paths (excluding redundant redirects like /riyadh-districts)
  const corePaths = [
    { path: "", changeFrequency: "daily" as const, priority: 1.0 },
    { path: "/house-shifting-riyadh", changeFrequency: "weekly" as const, priority: 0.98 },
    { path: "/prices", changeFrequency: "daily" as const, priority: 0.98 },
    { path: "/services", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/services/residential-moving", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/services/furniture-assembly", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/services/packing-services", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/services/commercial-office-relocation", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/services/ac-installation-removal", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/services/intercity-moving", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/fleet", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/areas", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/routes", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/process", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/contact", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/terms", changeFrequency: "monthly" as const, priority: 0.5 },
  ];

  // District detail paths (only published districts with verified bilingual content)
  const districtPaths = getPublishedDistrictSlugs().map((slug) => ({
    path: `/areas/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // Intercity route paths
  const routePaths = Object.keys(ROUTES_DATA).map((slug) => ({
    path: `/routes/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const allPaths = [...corePaths, ...districtPaths, ...routePaths];

  // Generate both English (default root) and Arabic (/ar/ prefix) entries
  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const item of allPaths) {
    // English URL
    sitemapEntries.push({
      url: `${baseUrl}${item.path}`,
      lastModified: now,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
    });

    // Arabic URL
    sitemapEntries.push({
      url: `${baseUrl}/ar${item.path}`,
      lastModified: now,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
    });
  }

  return sitemapEntries;
}
