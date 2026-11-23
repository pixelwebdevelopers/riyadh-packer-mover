import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROUTES_DATA } from "@/data/routesData";
import { RouteDetailContent } from "./RouteDetailContent";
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
    title: `${route.metaTitle.en} | ${route.metaTitle.ar}`,
    description: route.metaDescription.en || route.metaDescription.ar,
    alternates: getLanguageAlternates(`/routes/${params.slug}`, "en"),
    openGraph: {
      title: `${route.metaTitle.en} - ${route.metaTitle.ar}`,
      description: route.metaDescription.en || route.metaDescription.ar,
      url: `${SITE_CONFIG.baseUrl}/routes/${params.slug}`,
      type: "website",
    },
  };
}

export default function RoutePage({ params }: PageProps) {
  const route = ROUTES_DATA[params.slug];
  if (!route) {
    notFound();
  }

  return <RouteDetailContent route={route} />;
}
