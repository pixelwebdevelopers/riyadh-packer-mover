import React from "react";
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

interface AppRootLayoutProps {
  lang: "en" | "ar";
  dir: "ltr" | "rtl";
  children: React.ReactNode;
}

export function AppRootLayout({ lang, dir, children }: AppRootLayoutProps) {
  return (
    <html lang={lang} dir={dir} className={`${cairo.variable} ${tajawal.variable}`}>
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
