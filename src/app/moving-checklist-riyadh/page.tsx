import { Metadata } from "next";
import { SITE_CONFIG, getLanguageAlternates, buildSocialMeta } from "@/config/site";
import { MovingChecklistContent } from "@/app/moving-checklist-riyadh/MovingChecklistContent";
import { MOVING_CHECKLIST_FAQS_AR } from "@/data/movingChecklistData";

export const metadata: Metadata = {
  title: "أوقات منع الشاحنات في الرياض 2027 | دليل ونصائح نقل العفش والتصاريح",
  description:
    "دليل أوقات منع الشاحنات في الرياض 2027، نصائح نقل العفش خطوة بخطوة، ومتطلبات تصاريح دخول الكمباوندات والأبراج لتفادي التأخير وتلف الأثاث. اتصل 0530328860.",
  keywords: [
    "اوقات منع الشاحنات في الرياض",
    "نصائح نقل العفش بالرياض",
    "أوقات منع دخول الدينات الرياض",
    "متى يمنع دخول الشاحنات في الرياض",
    "اوقات منع الشاحنات في الرياض رمضان",
    "كم ساعة تفصل الثلاجة قبل النقل",
    "قائمة فحص نقل العفش الرياض",
    "تصريح نقل عفش كمباوند الرياض",
    "متى يبدأ منع الشاحنات بالرياض",
    "Riyadh truck ban hours 2027",
    "moving checklist Riyadh",
  ],
  alternates: getLanguageAlternates("/moving-checklist-riyadh", "ar"),
  ...buildSocialMeta({
    title: "أوقات منع الشاحنات في الرياض 2027 | دليل ونصائح نقل العفش",
    description:
      "أوقات منع الشاحنات المحدثة بالرياض، قائمة فحص قبل النقل بـ 14 يوماً، وتصاريح الكمباوندات.",
    path: "/moving-checklist-riyadh",
    lang: "ar",
    image: "/images/moving-checklist-riyadh.webp",
  }),
};

export default function ArabicMovingChecklistPage() {
  const pageUrl = `${SITE_CONFIG.baseUrl}/moving-checklist-riyadh`;

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "أوقات منع الشاحنات في الرياض 2027 | دليل ونصائح نقل العفش والتصاريح",
        description:
          "الدليل المحدث لأوقات منع الشاحنات في الرياض 2027، وقائمة التحضير الكاملة لنقل العفش، وتصاريح الكمباوندات.",
        inLanguage: "ar-SA",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".mc-summary", "#faqs h3", "#faqs p"],
        },
        isPartOf: { "@id": `${SITE_CONFIG.baseUrl}/#website` },
      },
      {
        "@type": "HowTo",
        name: "خطوات التحضير لنقل العفش في الرياض خارج أوقات منع الشاحنات",
        description: "دليل خطوة بخطوة قبل النقل بـ 14 يوماً وحتى تسليم المنزل بالرياض.",
        step: [
          { "@type": "HowToStep", position: 1, name: "قبل النقل بـ 7–14 يوماً", text: "تحديد موعد التسليم وإرسال فيديو عبر واتساب لتثبيت السعر ومقاس الدينا." },
          { "@type": "HowToStep", position: 2, name: "قبل النقل بـ 2–3 أيام", text: "استخراج تصريح دخول الكمباوند بالهويات ولوحات الشاحنات وحجز مصعد الخدمات." },
          { "@type": "HowToStep", position: 3, name: "قبل النقل بـ 24 ساعة", text: "فصل الثلاجة قبل 12–24 ساعة وتجهيز حقيبة المستندات والأغراض الثمينة." },
          { "@type": "HowToStep", position: 4, name: "يوم النقل والتسليم", text: "فرش لباد حماية الدرج والمصاعد وإعادة تركيب الغرف والمكيفات." },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: MOVING_CHECKLIST_FAQS_AR.map((f) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />
      <MovingChecklistContent />
    </>
  );
}
