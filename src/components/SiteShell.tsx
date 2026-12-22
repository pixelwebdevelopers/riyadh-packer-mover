"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { MobileDrawer } from "@/components/MobileDrawer";
import { Footer } from "@/components/Footer";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { WebMcpTools } from "@/components/WebMcpTools";
import { trackContactInteraction } from "@/lib/contactTracker";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleContactClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        trackContactInteraction("phone", window.location.pathname);
        const w = window as unknown as { gtag?: (...args: unknown[]) => void };
        if (typeof w.gtag === "function") {
          w.gtag("event", "generate_lead", {
            method: "phone",
            link_url: href,
            page_path: window.location.pathname,
          });
        }
      } else if (href.includes("wa.me")) {
        trackContactInteraction("whatsapp", window.location.pathname);
        const w = window as unknown as { gtag?: (...args: unknown[]) => void };
        if (typeof w.gtag === "function") {
          w.gtag("event", "generate_lead", {
            method: "whatsapp",
            link_url: href,
            page_path: window.location.pathname,
          });
        }
      }
    };

    document.addEventListener("click", handleContactClick, { capture: true });
    return () => document.removeEventListener("click", handleContactClick, { capture: true });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface-page" id="top">
      <WebMcpTools />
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
