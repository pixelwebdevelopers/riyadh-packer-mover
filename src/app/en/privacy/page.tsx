import { Metadata } from "next";
import { PrivacyPageContent } from "@/app/privacy/PrivacyPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy & Data Protection | Riyadh Packers Movers",
  description:
    "Privacy Policy for Riyadh Packers Movers aligned with Saudi PDPL standards. Learn how we handle moving quotes, WhatsApp surveys, and analytics.",
  alternates: getLanguageAlternates("/privacy", "en"),
  ...buildSocialMeta({
    title: "Privacy Policy & Data Protection | Riyadh Packers Movers",
    description:
      "How Riyadh Packers Movers protects customer contact and relocation booking details.",
    path: "/privacy",
    lang: "en",
  }),
};

export default function EnglishPrivacyPage() {
  return <PrivacyPageContent />;
}
