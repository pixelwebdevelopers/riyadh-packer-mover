import { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { NaqlAthathContent } from "./NaqlAthathContent";
import { ATHATH_FAQS } from "@/data/moneyPagesFaqs";

const pageUrl = `${SITE_CONFIG.baseUrl}/naql-athath-riyadh`;

export const metadata: Metadata = {
  title: "شركة نقل اثاث بالرياض | نقل اثاث مع الفك والتركيب",
  description:
    "شركة نقل اثاث بالرياض للفلل والشقق والمكاتب: تغليف آمن، فك وتركيب بواسطة نجارين، وسيارات مغطاة. اطلب عرض سعر الان على 0530328860",
  keywords: [
    "شركة نقل اثاث بالرياض",
    "نقل اثاث بالرياض",
    "نقل الاثاث بالرياض",
    "نقل اثاث",
    "شركة نقل اثاث",
    "نقل اثاث الرياض",
    "افضل شركة نقل اثاث بالرياض",
    "ارخص شركة نقل اثاث بالرياض",
  ],
  alternates: {
    canonical: pageUrl,
    languages: {
      "ar-SA": pageUrl,
      "en-US": `${SITE_CONFIG.baseUrl}/en/services/residential-moving`,
      "x-default": `${SITE_CONFIG.baseUrl}/en/services/residential-moving`,
    },
  },
  openGraph: {
    title: "شركة نقل اثاث بالرياض | نقل اثاث مع الفك والتركيب",
    description:
      "شركة نقل اثاث بالرياض للفلل والشقق والمكاتب: تغليف آمن، فك وتركيب بواسطة نجارين، وسيارات مغطاة. اتصل 0530328860.",
    url: pageUrl,
    siteName: "شركة نقل عفش بالرياض",
    locale: "ar_SA",
    type: "website",
    images: [{ url: "/images/service-residential.jpg", width: 1200, height: 630, alt: "شركة نقل اثاث بالرياض" }],
  },
};

export default function NaqlAthathRiyadhPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "شركة نقل اثاث بالرياض",
        serviceType: "نقل اثاث الفلل والمكاتب والمنازل",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: { "@type": "City", name: "الرياض" },
      },
      {
        "@type": "FAQPage",
        mainEntity: ATHATH_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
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
      <NaqlAthathContent />
    </>
  );
}
