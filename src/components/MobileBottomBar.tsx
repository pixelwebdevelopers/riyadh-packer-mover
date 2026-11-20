"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const MobileBottomBar: React.FC = () => {
  const { lang, t } = useLanguage();
  const phoneRaw = "966530328860";

  return (
    <aside
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-2xl lg:hidden"
      aria-label="Direct Quick Contact Bar"
    >
      <div className="max-w-md mx-auto grid grid-cols-2 gap-2">
        {/* Call Button */}
        <a
          href={`tel:+${phoneRaw}`}
          className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-action-call hover:bg-action-call-hover text-white font-bold text-sm shadow-md transition-all active:scale-95"
          aria-label="Call Riyadh Movers"
        >
          <Phone className="w-5 h-5 animate-bounce" />
          <span>{t.mobileBar.call}</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
            lang === "ar"
              ? "السلام عليكم، أحتاج استفسار وحجز نقل عفش في الرياض."
              : "Hello, I need an inquiry and booking for moving in Riyadh."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-action-whatsapp hover:bg-action-whatsapp-hover text-white font-bold text-sm shadow-md transition-all pulse-whatsapp active:scale-95"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5" />
          <span>{t.mobileBar.whatsapp}</span>
        </a>
      </div>
    </aside>
  );
};
