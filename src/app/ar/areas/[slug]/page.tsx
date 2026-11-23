import { Metadata } from "next";
import { notFound } from "next/navigation";
import { DISTRICTS_DATA } from "@/data/districtsData";
import { DistrictDetailContent } from "@/app/areas/[slug]/DistrictDetailContent";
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
    title: `${district.metaTitle.ar} | الرياض`,
    description: district.metaDescription.ar,
    alternates: getLanguageAlternates(`/areas/${params.slug}`, "ar"),
    openGraph: {
      title: `${district.metaTitle.ar} | دينا نقل أثاث بحي ${district.name.ar}`,
      description: district.metaDescription.ar,
      url: `${SITE_CONFIG.baseUrl}/ar/areas/${params.slug}`,
      siteName: "شركة نقل عفش بالرياض",
      locale: "ar_SA",
      type: "website",
    },
  };
}

export default function ArabicDistrictPage({ params }: PageProps) {
  const district = DISTRICTS_DATA[params.slug];
  if (!district) {
    notFound();
  }

  return <DistrictDetailContent district={district} />;
}
