import { Metadata } from "next";
import { ContactPageContent } from "@/app/contact/ContactPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "اتصل بنا | رقم دينا نقل عفش بالرياض 0530328860",
  description:
    "تواصل مع شركة نقل عفش بالرياض 24 ساعة عبر الهاتف أو واتساب 0530328860 للحصول على تسعيرة فورية وحجز دينا مقفلة وعمالة في أي حي.",
  alternates: getLanguageAlternates("/contact", "ar"),
  ...buildSocialMeta({
    title: "اتصل بنا | رقم دينا نقل عفش بالرياض 0530328860",
    description: "حجز فوري وخدمة عملاء على مدار 24 ساعة لنقل الأثاث في كافة أحياء الرياض.",
    path: "/contact",
    lang: "ar",
    image: "/images/hero-movers.jpg",
  }),
};

export default function ArabicContactPage() {
  return <ContactPageContent />;
}
