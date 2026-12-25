import { Metadata } from "next";
import { RefundPageContent } from "@/app/refund-policy/RefundPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund, Cancellation & Damage Guarantee Policy | Riyadh Packers Movers",
  description:
    "Pay-upon-completion policy, free 12-hour rescheduling, deposit refund rules, storage pro-rata refunds, and 48-hour damage resolution SLA.",
  alternates: getLanguageAlternates("/refund-policy", "en"),
  ...buildSocialMeta({
    title: "Refund, Cancellation & Damage Guarantee Policy | Riyadh Packers Movers",
    description:
      "Transparent cancellation, deposit refund, and transit damage guarantee terms in Riyadh.",
    path: "/refund-policy",
    lang: "en",
  }),
};

export default function EnglishRefundPage() {
  return <RefundPageContent />;
}
