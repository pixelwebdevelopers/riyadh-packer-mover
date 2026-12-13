import { Metadata } from "next";
import { TermsPageContent } from "@/app/terms/TermsPageContent";
import { getLanguageAlternates } from "@/config/site";

export const metadata: Metadata = {
  title: "الشروط والأحكام وضمان الخدمة | شركة نقل عفش بالرياض",
  description:
    "اطلع على الشروط والأحكام، سياسة التسعير الثابت، ضمان سلامة الأثاث، وطرق الدفع لدى شركة نقل عفش بالرياض.",
  alternates: getLanguageAlternates("/terms", "ar"),
};

export default function ArabicTermsPage() {
  return <TermsPageContent />;
}
