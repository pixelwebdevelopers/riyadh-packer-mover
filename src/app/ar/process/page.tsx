import { Metadata } from "next";
import { ProcessPageContent } from "@/app/process/ProcessPageContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "مراحل وخطوات نقل العفش | كيف نعمل في نقل الأثاث بالرياض",
  description:
    "بروتوكول نقل العفش المنظم في الرياض: المعاينة، فك الأثاث والتكييف، التغليف الحراري والفقاعي، التحميل في الدينا المقفلة، والنقل وإعادة التركيب والترتيب في الموقع الجديد.",
  alternates: getLanguageAlternates("/process", "ar"),
  openGraph: {
    title: "مراحل وخطوات نقل الأثاث المنزلي بالرياض | بروتوكول معتمد",
    description: "تعرف على خطوات العمل الاحترافية لضمان سلامة أثاثك 100% دون أي خدش.",
    url: `${SITE_CONFIG.baseUrl}/ar/process`,
    siteName: "شركة نقل عفش بالرياض",
    locale: "ar_SA",
    type: "website",
  },
};

export default function ArabicProcessPage() {
  const arabicHowToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "كيف يتم نقل العفش في الرياض (بروتوكول الـ 4 مراحل)",
    "description": "خطوات العمل المنظمة لنقل الأثاث المنزلي والمكتبي بالرياض مع الفك والتركيب والتغليف والضمان.",
    "totalTime": "PT5H",
    "supply": [
      { "@type": "HowToSupply", "name": "بلاستيك فقاعي مضاد للصدمات" },
      { "@type": "HowToSupply", "name": "كراتين نقل سميكة ومقواة" },
      { "@type": "HowToSupply", "name": "رولات تغليف حراري وسترتش ناعم" },
      { "@type": "HowToSupply", "name": "بطانيات قماشية مبطنة للشاحنة" }
    ],
    "tool": [
      { "@type": "HowToTool", "name": "معدات ومفكات نجارين كهربائية لفك غرف النوم" },
      { "@type": "HowToTool", "name": "عربات نقل وتروليات أجهزة كهربائية ثقيلة" },
      { "@type": "HowToTool", "name": "أحزمة ربط وتثبيت قوية داخل صندوق الدينا" }
    ],
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "المعاينة وتحديد السعر الثابت",
        "text": "تحديد حجم العفش وإصدار تسعيرة نهائية واضحة وثابتة بدون أي تكاليف خفية."
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "الفك الدقيق والتغليف الاحترافي",
        "text": "فك غرف النوم والمطابخ والمكيفات وتغليف كل قطعة بالبابلز والكرتون والسترتش المقاوم للغبار."
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "النقل في دينا مقفلة ومؤمنة",
        "text": "رص العفش وتثبيته بأحزمة خاصة داخل دينا صندوق مقفل يحميه من حرارة الشمس والغبار."
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "التركيب وضبط الميزان في المنزل الجديد",
        "text": "إعادة تركيب الأثاث في الغرف وضبط الأبواب وتركيب الستائر وتسليم المسكن جاهزاً."
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(arabicHowToSchema) }}
      />
      <ProcessPageContent />
    </>
  );
}
