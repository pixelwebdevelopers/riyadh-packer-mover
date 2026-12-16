import { Metadata } from "next";
import { getLanguageAlternates, buildSocialMeta, SITE_CONFIG } from "@/config/site";
import { StorageContent } from "@/app/storage-riyadh/StorageContent";
import { STORAGE_FAQS_EN } from "@/data/moneyPagesFaqs";

export const metadata: Metadata = {
  title: "Self Storage & Furniture Storage in Riyadh | 24/7 Secure Warehouses",
  description:
    "Secure furniture and self storage in Riyadh with door-to-warehouse pickup, 5-layer packing, and flexible monthly plans. Call 0530328860.",
  keywords: ["self storage riyadh", "furniture storage riyadh", "storage warehouse riyadh", "تخزين اثاث بالرياض"],
  alternates: getLanguageAlternates("/storage-riyadh", "en"),
  ...buildSocialMeta({
    title: "Self Storage & Furniture Storage in Riyadh",
    description: "Climate-protected furniture storage warehouses in Riyadh with pickup and packing.",
    path: "/storage-riyadh",
    lang: "en",
    image: "/images/service-packing.jpg",
  }),
};

export default function StorageRiyadhPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Furniture & Self Storage in Riyadh",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: { "@type": "City", name: "Riyadh" },
      },
      {
        "@type": "FAQPage",
        mainEntity: STORAGE_FAQS_EN.map((f) => ({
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
      <StorageContent />
    </>
  );
}
