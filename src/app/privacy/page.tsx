import { Metadata } from "next";
import { PrivacyPageContent } from "@/app/privacy/PrivacyPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "سياسة الخصوصية وحماية البيانات | شركة نقل عفش بالرياض",
  description:
    "سياسة الخصوصية وحماية البيانات الشخصية لدى شركة نقل عفش بالرياض وفق نظام حماية البيانات السعودي (PDPL). لا نبيع أو نشارك بيانات العملاء.",
  alternates: getLanguageAlternates("/privacy", "ar"),
  ...buildSocialMeta({
    title: "سياسة الخصوصية وحماية البيانات | شركة نقل عفش بالرياض",
    description:
      "كيف نحمي بيانات الحجز والصور والاستفسارات لدى شركة نقل عفش بالرياض.",
    path: "/privacy",
    lang: "ar",
  }),
};

export default function ArabicPrivacyPage() {
  return <PrivacyPageContent />;
}
