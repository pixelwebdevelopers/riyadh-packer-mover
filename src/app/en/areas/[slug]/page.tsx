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
    title: district.metaTitle.en,
    description: district.metaDescription.en,
    alternates: getLanguageAlternates(`/areas/${params.slug}`, "en"),
    openGraph: {
      title: district.metaTitle.en,
      description: district.metaDescription.en,
      url: `${SITE_CONFIG.baseUrl}/areas/${params.slug}`,
      siteName: "Riyadh Movers & Packers",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${district.name.en} Movers & Packers in Riyadh`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: district.metaTitle.en,
      description: district.metaDescription.en,
      images: [ogImage],
    },
  };
}

export default function DistrictPage({ params }: PageProps) {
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
