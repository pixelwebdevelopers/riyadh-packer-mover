import { Metadata } from "next";
import { CookiePageContent } from "@/app/cookie-policy/CookiePageContent";
import { getLanguageAlternates, buildSocialMeta } from "@/config/site";

export const metadata: Metadata = {
  title: "Cookie Policy | Riyadh Packers Movers",
  description:
    "Cookie Policy for Riyadh Packers Movers explaining essential language/session cookies, Google Analytics 4 measurement, and browser controls.",
  alternates: getLanguageAlternates("/cookie-policy", "en"),
  ...buildSocialMeta({
    title: "Cookie Policy | Riyadh Packers Movers",
    description:
      "How Riyadh Packers Movers uses essential and analytics cookies.",
    path: "/cookie-policy",
    lang: "en",
  }),
};

export default function EnglishCookiePage() {
  return <CookiePageContent />;
}
