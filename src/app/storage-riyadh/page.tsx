import { Metadata } from "next";
import { getLanguageAlternates, buildSocialMeta, SITE_CONFIG } from "@/config/site";
import { StorageContent } from "@/app/storage-riyadh/StorageContent";
import { STORAGE_FAQS_AR } from "@/data/moneyPagesFaqs";

export const metadata: Metadata = {
  title: "تخزين اثاث بالرياض | مستودعات تخزين مع النقل والتغليف",
  description:
    "خدمة تخزين الاثاث والعفش في مستودعات تخزين بالرياض مؤمنة ومكيفة مع النقل والتغليف الشهري والسنوي. اسال عن السعر الشهري على 0530328860.",
  keywords: [
    "تخزين اثاث بالرياض",
    "تخزين اثاث",
    "مستودعات تخزين بالرياض",
    "تخزين عفش بالرياض",
    "مستودعات تخزين",
    "مستودع تخزين اثاث بالرياض",
  ],
  alternates: getLanguageAlternates("/storage-riyadh", "ar"),
  ...buildSocialMeta({
    title: "تخزين اثاث بالرياض | مستودعات تخزين مع النقل والتغليف",
    description:
      "خدمة تخزين الاثاث والعفش في مستودعات تخزين بالرياض مع النقل والتغليف. اسال عن السعر الشهري على 0530328860.",
    path: "/storage-riyadh",
    lang: "ar",
    image: "/images/service-packing.jpg",
  }),
};

export default function ArabicStorageRiyadhPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "تخزين اثاث بالرياض",
        provider: { "@id": `${SITE_CONFIG.baseUrl}/#movingcompany` },
        areaServed: { "@type": "City", name: "الرياض" },
      },
      {
        "@type": "FAQPage",
        mainEntity: STORAGE_FAQS_AR.map((f) => ({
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
