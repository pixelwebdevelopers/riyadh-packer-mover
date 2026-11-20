import type { Metadata } from "next";
import { Cairo, Tajawal } from "next/font/google";
import "@/styles/globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { StructuredData } from "@/components/StructuredData";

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
  title: "شركة نقل عفش بالرياض | دينا نقل اثاث مع الفك والتركيب والتغليف 24 ساعة",
  description:
    "افضل شركة نقل عفش بالرياض، خدمات نقل اثاث احترافية مع الفك والتركيب، تغليف شامل، دينا نقل مجهزة ومغلقة، فنيين ونجارين محترفين لنقل الفلل والشقق والمكاتب في كافة احياء الرياض وخارجها بأرخص الاسعار.",
  keywords: [
    "نقل عفش بالرياض",
    "شركة نقل اثاث بالرياض",
    "دينا نقل عفش بالرياض",
    "ارخص شركة نقل عفش بالرياض",
    "افضل شركة نقل اثاث بالرياض",
    "نقل اثاث مع الفك والتركيب",
    "تغليف اثاث بالرياض",
    "ونيت نقل عفش بالرياض",
    "نقل عفش شمال الرياض",
    "نقل عفش شرق الرياض",
    "نقل عفش غرب الرياض",
    "نقل عفش جنوب الرياض",
    "movers and packers in riyadh",
    "furniture moving riyadh",
    "house shifting riyadh",
    "office relocation riyadh",
  ],
  authors: [{ name: "Riyadh Movers & Packers" }],
  creator: "Riyadh Movers & Packers",
  publisher: "Riyadh Movers & Packers",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: "https://riyadhmoverspackers.com",
    languages: {
      "ar-SA": "https://riyadhmoverspackers.com",
      "en-US": "https://riyadhmoverspackers.com/?lang=en",
    },
  },
  openGraph: {
    title: "شركة نقل عفش بالرياض | دينا نقل اثاث مع الفك والتركيب والتغليف",
    description:
      "خدمات نقل الأثاث في الرياض بأحدث الشاحنات المغلقة مع الفك والتركيب والتغليف الشامل وضمان الأمان 100%.",
    url: "https://riyadhmoverspackers.com",
    siteName: "Riyadh Movers & Packers",
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: "/images/hero-truck.svg",
        width: 1200,
        height: 630,
        alt: "دينا نقل عفش بالرياض",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "شركة نقل عفش بالرياض | دينا نقل اثاث 24 ساعة",
    description: "أسرع وأرخص نقل اثاث وعفش بالرياض مع الفك والتركيب والتغليف الاحترافي.",
    images: ["/images/hero-truck.svg"],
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
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${tajawal.variable}`}>
      <head>
        <link rel="icon" href="/images/logo.svg" type="image/svg+xml" />
        <StructuredData />
      </head>
      <body className="antialiased selection:bg-brand-accent selection:text-slate-900">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
