import { Metadata } from "next";
import { TermsPageContent } from "@/app/terms/TermsPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | Riyadh Packers Movers",
  description:
    "Read the service terms, fixed-price quote policy, furniture damage guarantee, and payment terms for Riyadh Packers Movers.",
  alternates: getLanguageAlternates("/terms", "en"),
  ...buildSocialMeta({
    title: "Terms & Conditions | Riyadh Packers Movers",
    description:
      "Service terms, fixed-price quote policy, furniture damage guarantee, and payment terms.",
    path: "/terms",
    lang: "en",
  }),
};

export default function TermsPage() {
  return <TermsPageContent />;
}
