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
    { path: "/villa-moving-riyadh", changeFrequency: "weekly" as const, priority: 0.98 },
    { path: "/compound-moving-riyadh", changeFrequency: "weekly" as const, priority: 0.96 },
    { path: "/ikea-kitchen-assembly-riyadh", changeFrequency: "weekly" as const, priority: 0.96 },
    { path: "/same-day-movers-riyadh", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/moving-cost-calculator-riyadh", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/moving-checklist-riyadh", changeFrequency: "weekly" as const, priority: 0.92 },
    { path: "/storage-riyadh", changeFrequency: "weekly" as const, priority: 0.92 },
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
    { path: "/areas/north-riyadh", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/areas/east-riyadh", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/areas/south-riyadh", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/areas/west-riyadh", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/routes", changeFrequency: "weekly" as const, priority: 0.95 },
    { path: "/process", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/contact", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/terms", changeFrequency: "monthly" as const, priority: 0.5 },
    { path: "/privacy", changeFrequency: "monthly" as const, priority: 0.5 },
    { path: "/refund-policy", changeFrequency: "monthly" as const, priority: 0.5 },
    { path: "/cookie-policy", changeFrequency: "monthly" as const, priority: 0.4 },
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

  // Generate both Arabic (default root) and English (/en prefix) entries
  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const item of allPaths) {
    // Arabic URL (default root)
    sitemapEntries.push({
      url: `${baseUrl}${item.path}`,
      lastModified: now,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
    });

    // English URL (/en prefix)
    sitemapEntries.push({
      url: `${baseUrl}/en${item.path}`,
      lastModified: now,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
    });
  }

  // Arabic-only high-volume money pages at root
  sitemapEntries.push(
    {
      url: `${baseUrl}/dyna-naql-afsh-riyadh`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.98,
    },
    {
      url: `${baseUrl}/naql-athath-riyadh`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    }
  );

  return sitemapEntries;
}
