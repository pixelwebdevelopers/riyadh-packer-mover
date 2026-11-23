import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROUTES_DATA } from "@/data/routesData";
import { RouteDetailContent } from "@/app/routes/[slug]/RouteDetailContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return Object.keys(ROUTES_DATA).map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const route = ROUTES_DATA[params.slug];
  if (!route) return {};

  return {
    title: `${route.metaTitle.ar} | أسعار دينا النقل المباشر`,
    description: route.metaDescription.ar,
    alternates: getLanguageAlternates(`/routes/${params.slug}`, "ar"),
    openGraph: {
      title: `${route.metaTitle.ar} - دينا نقل اثاث مضمونة`,
      description: route.metaDescription.ar,
      url: `${SITE_CONFIG.baseUrl}/ar/routes/${params.slug}`,
      siteName: "شركة نقل عفش بالرياض",
      locale: "ar_SA",
      type: "website",
    },
  };
}

export default function ArabicRouteDetailPage({ params }: PageProps) {
  const route = ROUTES_DATA[params.slug];
  if (!route) {
    notFound();
  }

  return <RouteDetailContent route={route} />;
}
