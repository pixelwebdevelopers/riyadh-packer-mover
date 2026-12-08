"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { MobileDrawer } from "@/components/MobileDrawer";
import { Footer } from "@/components/Footer";
import { MobileBottomBar } from "@/components/MobileBottomBar";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleContactClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const isPhone = href.startsWith("tel:");
      const isWhatsApp = href.includes("wa.me");
      if (!isPhone && !isWhatsApp) return;

      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof w.gtag !== "function") return;

      w.gtag("event", "contact_click", {
        method: isPhone ? "phone" : "whatsapp",
        link_url: href,
      });

      try {
        if (!sessionStorage.getItem("rpm_contact_conv_sent")) {
          w.gtag("event", "conversion", {
            send_to: "AW-18618100717/_BM5CNHV6McdEO3X5q1F",
          });
          sessionStorage.setItem("rpm_contact_conv_sent", "1");
        }
      } catch {
        w.gtag("event", "conversion", {
          send_to: "AW-18618100717/_BM5CNHV6McdEO3X5q1F",
        });
      }
    };

    document.addEventListener("click", handleContactClick);
    return () => document.removeEventListener("click", handleContactClick);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface-page" id="top">
      {/* Site Header */}
      <Header onOpenMobileMenu={() => setMobileMenuOpen(true)} />

      {/* Mobile Off-Canvas Drawer Menu */}
      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky Quick Action Bar (Call & WhatsApp) */}
      <MobileBottomBar />
    </div>
  );
}
