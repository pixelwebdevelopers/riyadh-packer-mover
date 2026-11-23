import { Metadata } from "next";
import { notFound } from "next/navigation";
import { DISTRICTS_DATA } from "@/data/districtsData";
import { DistrictDetailContent } from "./DistrictDetailContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return Object.keys(DISTRICTS_DATA).map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const district = DISTRICTS_DATA[params.slug];
  if (!district) return {};

  return {
    title: `${district.metaTitle.ar} | ${district.name.en} Moving Services`,
    description: district.metaDescription.en || district.metaDescription.ar,
    alternates: getLanguageAlternates(`/areas/${params.slug}`, "en"),
    openGraph: {
      title: `${district.metaTitle.en} - ${district.metaTitle.ar}`,
      description: district.metaDescription.en || district.metaDescription.ar,
      url: `${SITE_CONFIG.baseUrl}/areas/${params.slug}`,
      type: "website",
    },
  };
}

export default function DistrictPage({ params }: PageProps) {
  const district = DISTRICTS_DATA[params.slug];
  if (!district) {
    notFound();
  }

  return <DistrictDetailContent district={district} />;
}
