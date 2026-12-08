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
    title: route.metaTitle.ar,
    description: route.metaDescription.ar,
    alternates: getLanguageAlternates(`/routes/${params.slug}`, "ar"),
    openGraph: {
      title: route.metaTitle.ar,
      description: route.metaDescription.ar,
      url: `${SITE_CONFIG.baseUrl}/ar/routes/${params.slug}`,
      siteName: "شركة نقل عفش بالرياض",
      locale: "ar_SA",
      type: "website",
      images: [
        {
          url: "/images/service-intercity.jpg",
          width: 1200,
          height: 630,
          alt: route.name.ar,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: route.metaTitle.ar,
      description: route.metaDescription.ar,
      images: ["/images/service-intercity.jpg"],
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
