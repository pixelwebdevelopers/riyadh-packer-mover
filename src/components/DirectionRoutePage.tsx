import React from "react";
import { Metadata } from "next";
import { getLanguageAlternates, buildSocialMeta, SITE_CONFIG } from "@/config/site";
import { DIRECTION_PAGES, DirectionPageConfig } from "@/data/directionsData";
import { DirectionPageContent } from "@/components/DirectionPageContent";

export function getDirectionMetadata(
  slug: DirectionPageConfig["slug"],
  lang: "en" | "ar"
): Metadata {
  const cfg = DIRECTION_PAGES[slug];
  return {
    title: cfg.metaTitle[lang],
    description: cfg.metaDescription[lang],
    alternates: getLanguageAlternates(`/areas/${slug}`, lang),
    ...buildSocialMeta({
      title: cfg.metaTitle[lang],
      description: cfg.metaDescription[lang],
      path: `/areas/${slug}`,
      lang,
      image: cfg.heroImage,
    }),
  };
}

export const DirectionRouteView: React.FC<{
  slug: DirectionPageConfig["slug"];
  lang: "en" | "ar";
}> = ({ slug, lang }) => {
  const cfg = DIRECTION_PAGES[slug];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: cfg.h1[lang],
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: { "@type": "Place", name: cfg.h1[lang] },
      },
      {
        "@type": "FAQPage",
        mainEntity: cfg.faqs.map((f) => ({
          "@type": "Question",
          name: f.q[lang],
          acceptedAnswer: { "@type": "Answer", text: f.a[lang] },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <DirectionPageContent config={cfg} />
    </>
  );
};
