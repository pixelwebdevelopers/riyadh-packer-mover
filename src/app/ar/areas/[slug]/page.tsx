import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getDistrictLayoutVariant,
  getNearbyPublishedDistricts,
  getPublishedDistrict,
  getPublishedDistrictSlugs,
  toDistrictSummary,
} from "@/data/districtsData";
import { DistrictDetailContent } from "@/app/areas/[slug]/DistrictDetailContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getPublishedDistrictSlugs().map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const district = getPublishedDistrict(params.slug);
  if (!district) return {};

  const ogImage = district.heroImage || "/images/hero-movers.jpg";

  return {
    title: district.metaTitle.ar,
    description: district.metaDescription.ar,
    alternates: getLanguageAlternates(`/areas/${params.slug}`, "ar"),
    openGraph: {
      title: district.metaTitle.ar,
      description: district.metaDescription.ar,
      url: `${SITE_CONFIG.baseUrl}/ar/areas/${params.slug}`,
      siteName: "شركة نقل عفش بالرياض",
      locale: "ar_SA",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `نقل عفش ${district.name.ar} بالرياض`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: district.metaTitle.ar,
      description: district.metaDescription.ar,
      images: [ogImage],
    },
  };
}

export default function ArabicDistrictPage({ params }: PageProps) {
  const district = getPublishedDistrict(params.slug);
  if (!district) {
    notFound();
  }

  return (
    <DistrictDetailContent
      district={district}
      variant={getDistrictLayoutVariant(district)}
      nearbyDistricts={getNearbyPublishedDistricts(district, 4).map(toDistrictSummary)}
    />
  );
}
