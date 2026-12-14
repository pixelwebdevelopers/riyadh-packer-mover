import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { servicesData } from "@/data/pagesContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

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
    ...buildSocialMeta({
      title: service.metaTitle.ar,
      description: service.metaDescription.ar,
      path: `/services/${params.slug}`,
      lang: "ar",
      image: service.image,
    }),
  };
}

export default function ArabicServiceDetailPage({ params }: PageProps) {
  const service = servicesData[params.slug];
  if (!service) {
    notFound();
  }

  return <ServiceDetailTemplate service={service} />;
}
