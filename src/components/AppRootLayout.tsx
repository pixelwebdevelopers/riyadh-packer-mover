import React from "react";
import localFont from "next/font/local";
import "@/styles/globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { StructuredData } from "@/components/StructuredData";
import { SiteShell } from "@/components/SiteShell";

const cairo = localFont({
  src: [
    { path: "../fonts/cairo-variable-arabic.woff2", weight: "500 900", style: "normal" },
    { path: "../fonts/cairo-variable-latin.woff2", weight: "500 900", style: "normal" },
  ],
  variable: "--font-cairo",
  display: "swap",
});

const tajawal = localFont({
  src: [
    { path: "../fonts/tajawal-400-arabic.woff2", weight: "400", style: "normal" },
    { path: "../fonts/tajawal-400-latin.woff2", weight: "400", style: "normal" },
    { path: "../fonts/tajawal-500-arabic.woff2", weight: "500", style: "normal" },
    { path: "../fonts/tajawal-500-latin.woff2", weight: "500", style: "normal" },
    { path: "../fonts/tajawal-700-arabic.woff2", weight: "700", style: "normal" },
    { path: "../fonts/tajawal-700-latin.woff2", weight: "700", style: "normal" },
    { path: "../fonts/tajawal-800-arabic.woff2", weight: "800", style: "normal" },
    { path: "../fonts/tajawal-800-latin.woff2", weight: "800", style: "normal" },
  ],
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
