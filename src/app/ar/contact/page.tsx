import { Metadata } from "next";
import { ContactPageContent } from "@/app/contact/ContactPageContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "اتصل بنا | رقم دينا نقل عفش بالرياض 0530328860 خدمة 24 ساعة",
  description:
    "تواصل مع أفضل شركة نقل عفش بالرياض على مدار الساعة. اتصل هاتفياً أو عبر الواتساب على 0530328860 للحصول على تسعيرة فورية وتأكيد حجز الدينا والعمالة بأي وقت.",
  alternates: getLanguageAlternates("/contact", "ar"),
  openGraph: {
    title: "اتصل بنا | رقم دينا نقل عفش بالرياض 0530328860",
    description: "حجز فوري وخدمة عملاء على مدار 24 ساعة لنقل الأثاث في كافة أحياء الرياض.",
    url: `${SITE_CONFIG.baseUrl}/ar/contact`,
    siteName: "شركة نقل عفش بالرياض",
    locale: "ar_SA",
    type: "website",
  },
};

export default function ArabicContactPage() {
  return <ContactPageContent />;
}
