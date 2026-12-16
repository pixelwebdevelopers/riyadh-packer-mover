import { Metadata } from "next";
import { ContactPageContent } from "@/app/contact/ContactPageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Riyadh Packers Movers | 24/7 Phone & WhatsApp 0530328860",
  description:
    "Get in touch with Riyadh Packers Movers for instant quotes, emergency Dyna truck dispatch, and household relocation booking in Riyadh. Call or WhatsApp +966 53 032 8860.",
  keywords: [
    "contact movers riyadh",
    "movers riyadh phone number",
    "whatsapp movers riyadh",
    "اتصل بشركة نقل عفش بالرياض",
    "رقم دينا نقل عفش بالرياض",
    "ارقام شركات نقل الاثاث بالرياض",
  ],
  alternates: getLanguageAlternates("/contact", "en"),
  ...buildSocialMeta({
    title: "Contact Riyadh Packers Movers | 24/7 Phone & WhatsApp",
    description:
      "Instant quotes, emergency Dyna truck dispatch, and household relocation booking in Riyadh. Call or WhatsApp +966 53 032 8860.",
    path: "/contact",
    lang: "en",
  }),
};

export default function ContactPage() {
  return <ContactPageContent />;
}
