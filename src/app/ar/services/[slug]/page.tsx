import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = servicesData[params.slug];
  if (!service) return {};

  return {
    title: `${service.metaTitle.ar} | الرياض`,
    description: service.metaDescription.ar,
    alternates: getLanguageAlternates(`/services/${params.slug}`, "ar"),
    openGraph: {
      title: service.metaTitle.ar,
      description: service.metaDescription.ar,
      url: `${SITE_CONFIG.baseUrl}/ar/services/${params.slug}`,
      siteName: "شركة نقل عفش بالرياض",
      locale: "ar_SA",
      type: "website",
      images: [
        {
          url: service.image,
          alt: service.metaTitle.ar,
        },
      ],
    },
  };
}

export default function ArabicServiceDetailPage({ params }: PageProps) {
  const service = servicesData[params.slug];
  if (!service) {
    notFound();
  }

  return <ServiceDetailTemplate service={service} />;
}
