import type { Metadata } from "next";
import { headers } from "next/headers";
import { AppRootLayout } from "@/components/AppRootLayout";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.baseUrl),
  title: {
    default: "نقل عفش بالرياض | شركة نقل عفش واثاث 24 ساعة",
    template: "%s",
  },
  description:
    "نقل عفش بالرياض بسيارات دينا مغطاة وعمالة مدربة ونجارين لفك وتركيب الاثاث والمكيفات. خدمة 24 ساعة في جميع احياء الرياض. اتصل 0530328860.",
  authors: [{ name: "Riyadh Packers Movers" }],
  creator: "Riyadh Packers Movers",
  publisher: "Riyadh Packers Movers",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localeHeader = headers().get("x-locale");
  const isEnglish = localeHeader === "en";

  return (
    <AppRootLayout lang={isEnglish ? "en" : "ar"} dir={isEnglish ? "ltr" : "rtl"}>
      {children}
    </AppRootLayout>
  );
}
