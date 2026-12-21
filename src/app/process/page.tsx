import { Metadata } from "next";
import { ProcessPageContent } from "@/app/process/ProcessPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "خطوات ومراحل نقل العفش بالرياض | كيف نعمل بأمان 100%",
  description:
    "مراحل نقل العفش بالرياض: المعاينة، فك الأثاث والمكيفات، التغليف الحراري والفقاعي، التحميل في الدينا المقفلة، والتركيب في منزلك الجديد. اتصل 0530328860.",
  alternates: getLanguageAlternates("/process", "ar"),
  ...buildSocialMeta({
    title: "خطوات ومراحل نقل العفش بالرياض | كيف نعمل بأمان 100%",
    description: "تعرف على خطوات العمل الاحترافية لضمان سلامة أثاثك 100% دون أي خدش.",
    path: "/process",
    lang: "ar",
    image: "/images/crew-team.jpg",
  }),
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
