import { Metadata } from "next";
import { RoutesHubContent } from "@/app/routes/RoutesHubContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "نقل عفش من الرياض إلى مدن المملكة | رحلات يومية",
  description:
    "نقل عفش من الرياض إلى جدة، الدمام، القصيم، أبها، والخرج بدينا مقفلة وتوصيل سريع من الباب للباب مع التغليف والتركيب والضمان. اتصل 0530328860.",
  alternates: getLanguageAlternates("/routes", "ar"),
  ...buildSocialMeta({
    title: "نقل عفش من الرياض إلى مدن المملكة | رحلات يومية",
    description: "رحلات نقل اثاث منتظمة من الرياض إلى جميع مدن ومحافظات المملكة العربية السعودية.",
    path: "/routes",
    lang: "ar",
    image: "/images/service-intercity.jpg",
  }),
};

export default function ArabicRoutesPage() {
  const routesFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "هل الشاحنة خاصة بأثاثي أم مشتركة مع عملاء آخرين؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "جميع رحلاتنا بدينا مقفلة ومستقلة تماماً لأثاثك فقط دون خلط مع أي عميل آخر.",
        },
      },
      {
        "@type": "Question",
        name: "هل تتوفر خصومات على رحلات العودة إلى الرياض؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نعم، رحلات العودة اليومية من جدة والدمام والقصيم وأبها إلى الرياض توفر خصماً يصل إلى 25%.",
        },
      },
      {
        "@type": "Question",
        name: "كيف يُحمى الأثاث على الطرق السريعة لمسافات 400–1,000 كم؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نطبق تغليفاً خماسياً بالفقاعات واللباد والكراتين المزدوجة مع أحزمة ربط داخل دينا معزولة ومقفلة.",
        },
      },
      {
        "@type": "Question",
        name: "هل يشمل السعر فك الأثاث وتركيبه في المدينة الجديدة؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نعم، يتولى النجارون الفك قبل الانطلاق وإعادة التركيب الكامل عند الوصول للمنزل الجديد.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(routesFaqSchema) }}
      />
      <RoutesHubContent />
    </>
  );
}
