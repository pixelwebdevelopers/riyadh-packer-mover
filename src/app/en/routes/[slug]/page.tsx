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
    title: route.metaTitle.en,
    description: route.metaDescription.en,
    alternates: getLanguageAlternates(`/routes/${params.slug}`, "en"),
    openGraph: {
      title: route.metaTitle.en,
      description: route.metaDescription.en,
      url: `${SITE_CONFIG.baseUrl}/routes/${params.slug}`,
      siteName: "Riyadh Movers & Packers",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/images/service-intercity.jpg",
          width: 1200,
          height: 630,
          alt: route.name.en,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: route.metaTitle.en,
      description: route.metaDescription.en,
      images: ["/images/service-intercity.jpg"],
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
