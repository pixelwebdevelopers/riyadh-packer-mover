import type { Metadata } from "next";
import { Cairo, Tajawal } from "next/font/google";
import "@/styles/globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { StructuredData } from "@/components/StructuredData";
import { SiteShell } from "@/components/SiteShell";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://riyadhmoverspackers.com"),
  title: "Riyadh Movers & Packers | Reliable House & Office Relocation in Riyadh",
  description:
    "Leading movers and packers in Riyadh, Saudi Arabia. Villa, apartment & office relocation with master carpenters, multi-layer packing, closed Dyna trucks, and AC installation. 24/7 service across all Riyadh districts.",
  keywords: [
    "movers and packers in riyadh",
    "riyadh packers movers",
    "furniture moving riyadh",
    "house shifting riyadh",
    "dyna moving truck riyadh",
    "best moving company in riyadh",
    "cheap movers riyadh",
    "furniture dismantling and assembly riyadh",
    "نقل عفش بالرياض",
    "شركة نقل اثاث بالرياض",
    "دينا نقل عفش بالرياض",
    "ارخص شركة نقل عفش بالرياض",
    "نقل اثاث مع الفك والتركيب",
    "نقل عفش شمال الرياض",
    "نقل عفش شرق الرياض",
  ],
  authors: [{ name: "Riyadh Packers Movers" }],
  creator: "Riyadh Packers Movers",
  publisher: "Riyadh Packers Movers",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: "https://riyadhmoverspackers.com",
    languages: {
      "en-US": "https://riyadhmoverspackers.com",
      "ar-SA": "https://riyadhmoverspackers.com/?lang=ar",
    },
  },
  openGraph: {
    title: "Riyadh Packers Movers | Professional Moving & Relocation Services in Riyadh",
    description:
      "24/7 furniture moving, safe packing, master carpenters & enclosed Dyna trucks across all Riyadh districts. Call +966 53 032 8860.",
    url: "https://riyadhmoverspackers.com",
    siteName: "Riyadh Packers Movers",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/hero-movers.jpg",
        width: 1200,
        height: 630,
        alt: "Riyadh Packers Movers Moving Team & Truck",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Riyadh Packers Movers | 24/7 Movers in Riyadh",
    description: "Stress-free moving with professional packers, carpenters and closed Dyna trucks in Riyadh.",
    images: ["/images/hero-movers.jpg"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className={`${cairo.variable} ${tajawal.variable}`}>
      <head>
        <link rel="icon" href="/images/logo.png" type="image/png" />
        <StructuredData />
      </head>
      <body className="antialiased selection:bg-brand-accent selection:text-slate-900 bg-surface-page">
        <LanguageProvider>
          <SiteShell>{children}</SiteShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
