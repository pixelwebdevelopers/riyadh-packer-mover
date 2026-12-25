import { Metadata } from "next";
import { RefundPageContent } from "@/app/refund-policy/RefundPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "سياسة الاسترداد والإلغاء وضمان التعويض | شركة نقل عفش بالرياض",
  description:
    "اطلع على سياسة الدفع بعد التسليم، الإلغاء وإعادة الجدولة المجانية قبل 12 ساعة، واسترداد عقود التخزين وضمان التعويض لدى شركة نقل عفش بالرياض.",
  alternates: getLanguageAlternates("/refund-policy", "ar"),
  ...buildSocialMeta({
    title: "سياسة الاسترداد والإلغاء وضمان التعويض | شركة نقل عفش بالرياض",
    description:
      "قواعد عادلة للإلغاء المجاني، استرداد العربون، وضمان سلامة الأثاث خلال 48 ساعة.",
    path: "/refund-policy",
    lang: "ar",
  }),
};

export default function ArabicRefundPage() {
  return <RefundPageContent />;
}
