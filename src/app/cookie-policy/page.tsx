import { Metadata } from "next";
import { CookiePageContent } from "@/app/cookie-policy/CookiePageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "سياسة ملفات تعريف الارتباط (Cookies) | شركة نقل عفش بالرياض",
  description:
    "تعرف على كيفية استخدام موقع شركة نقل عفش بالرياض لملفات تعريف الارتباط الأساسية وGoogle Analytics وكيفية إدارتها من المتصفح.",
  alternates: getLanguageAlternates("/cookie-policy", "ar"),
  ...buildSocialMeta({
    title: "سياسة ملفات تعريف الارتباط (Cookies) | شركة نقل عفش بالرياض",
    description:
      "تفاصيل ملفات تعريف الارتباط الأساسية والتحليلية وخيارات التحكم للمستخدمين.",
    path: "/cookie-policy",
    lang: "ar",
  }),
};

export default function ArabicCookiePage() {
  return <CookiePageContent />;
}
