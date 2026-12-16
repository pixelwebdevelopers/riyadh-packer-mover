import { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { DynaWanaitContent } from "./DynaWanaitContent";
import { DYNA_FAQS } from "@/data/moneyPagesFaqs";

const pageUrl = `${SITE_CONFIG.baseUrl}/dyna-naql-afsh-riyadh`;

export const metadata: Metadata = {
  title: "دينا نقل عفش بالرياض | دينا مغطى بسعر واضح – 24 ساعة",
  description:
    "احجز دينا نقل عفش بالرياض: دينا مغطى مع عمال وفك وتركيب، وونيت للنقل الصغير. وصول سريع وسعر واضح قبل النقل. اتصل 0530328860",
  keywords: [
    "دينا نقل عفش بالرياض",
    "دينا نقل عفش",
    "ونيت نقل عفش بالرياض",
    "دينا نقل عفش شمال الرياض",
    "دينا نقل",
    "دينا نقل اثاث بالرياض",
    "دينا توصيل مشاوير بالرياض",
  ],
  alternates: {
    canonical: pageUrl,
    languages: {
      "ar-SA": pageUrl,
      "en-US": `${SITE_CONFIG.baseUrl}/en/fleet`,
      "x-default": `${SITE_CONFIG.baseUrl}/en/fleet`,
    },
  },
  openGraph: {
    title: "دينا نقل عفش بالرياض | دينا مغطى بسعر واضح – 24 ساعة",
    description:
      "احجز دينا نقل عفش بالرياض: دينا مغطى مع عمال وفك وتركيب، وونيت للنقل الصغير. اتصل 0530328860.",
    url: pageUrl,
    siteName: "شركة نقل عفش بالرياض",
    locale: "ar_SA",
    type: "website",
    images: [{ url: "/images/fleet-dyna-large.jpg", width: 1200, height: 630, alt: "دينا نقل عفش بالرياض" }],
  },
};

export default function DynaNaqlAfshPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "دينا نقل عفش بالرياض",
        serviceType: "دينا نقل عفش وونيت نقل أثاث",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: { "@type": "City", name: "الرياض" },
      },
      {
        "@type": "FAQPage",
        mainEntity: DYNA_FAQS.map((f) => ({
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
      <DynaWanaitContent />
    </>
  );
}
