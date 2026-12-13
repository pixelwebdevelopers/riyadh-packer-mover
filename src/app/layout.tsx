import type { Metadata } from "next";
import "@/styles/globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { StructuredData } from "@/components/StructuredData";
import { SiteShell } from "@/components/SiteShell";
import { SITE_CONFIG, getLanguageAlternates } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.baseUrl),
  title: "Riyadh Movers & Packers | Reliable Relocation in Riyadh",
  description:
    "Leading movers and packers in Riyadh. Villa, apartment & office moving with master carpenters, closed Dyna trucks & 100% safety guarantee. Call 0530328860.",
  authors: [{ name: "Riyadh Packers Movers" }],
  creator: "Riyadh Packers Movers",
  publisher: "Riyadh Packers Movers",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: getLanguageAlternates("", "en"),
  openGraph: {
    title: "Riyadh Movers & Packers | Professional Moving & Relocation Services in Riyadh",
    description:
      "24/7 furniture moving, safe packing, master carpenters & enclosed Dyna trucks across all Riyadh districts. Call +966 53 032 8860.",
    url: SITE_CONFIG.baseUrl,
    siteName: "Riyadh Movers & Packers",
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
    title: "Riyadh Movers & Packers | 24/7 Movers in Riyadh",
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
  return (
    <html lang="en" dir="ltr">
      <head>
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-8CMRSQCJVP"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-8CMRSQCJVP');`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&family=Tajawal:wght@400;500;700;800&display=swap"
        />
        <link rel="alternate" type="text/plain" title="LLMs Context" href="/llms.txt" />
        <link rel="alternate" type="text/plain" title="LLMs Full Knowledge Base" href="/llms-full.txt" />
      </head>
      <body className="antialiased selection:bg-brand-accent selection:text-slate-900 bg-surface-page">
        <StructuredData />
        <LanguageProvider>
          <SiteShell>{children}</SiteShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
