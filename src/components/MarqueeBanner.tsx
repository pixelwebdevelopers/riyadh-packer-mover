"use client";

import React from "react";
import { Truck, ShieldCheck, Clock, Wrench, Package, Phone, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const MarqueeBanner: React.FC = () => {
  const { lang } = useLanguage();

  const itemsEn = [
    { icon: Truck, text: "24/7 MOVERS AND PACKERS IN RIYADH" },
    { icon: Clock, text: "FAST 25–30 MINUTE ON-SITE ARRIVAL" },
    { icon: ShieldCheck, text: "100% ZERO-DAMAGE GUARANTEE" },
    { icon: Wrench, text: "MASTER CARPENTERS FOR VILLA & IKEA MOVING" },
    { icon: Package, text: "HEAVY-DUTY 5-LAYER BUBBLE PACKAGING" },
    { icon: Phone, text: "DIRECT DISPATCH DESK: 0530328860" },
    { icon: Sparkles, text: "NORTH, EAST, CENTRAL, WEST & SOUTH DISTRICTS" },
  ];

  const itemsAr = [
    { icon: Truck, text: "دينا نقل عفش مجهزة متوفرة الآن في كافة أحياء الرياض" },
    { icon: Clock, text: "وصول سريع خلال 25 إلى 30 دقيقة لموقعك" },
    { icon: ShieldCheck, text: "ضمان سلامة 100% ضد الخدش والكسر" },
    { icon: Wrench, text: "نجارون محترفون لفك وتركيب أثاث ايكيا وغرف النوم" },
    { icon: Package, text: "تغليف كرتوني وفقاعي أصلي متعدد الطبقات" },
    { icon: Phone, text: "اتصال وحجز فوري 24 ساعة: 0530328860" },
    { icon: Sparkles, text: "تغطية شاملة: شمال، شرق، وسط، غرب وجنوب الرياض" },
  ];

  const items = lang === "ar" ? itemsAr : itemsEn;

  return (
    <div className="relative w-full bg-[#001D33] border-y border-[#F5A623]/30 py-3.5 overflow-hidden shadow-inner z-20">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#002B49] via-[#001D33] to-[#002B49] opacity-80" />

      {/* Infinite Scrolling Track */}
      <div className="relative flex overflow-x-hidden">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`a-${idx}`}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/70 text-xs sm:text-sm font-bold text-slate-100 shadow-sm"
              >
                <Icon className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                <span>{item.text}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] ms-2 opacity-80" />
              </div>
            );
          })}
          <div className="flex items-center gap-8" aria-hidden="true">
            {items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`b-${idx}`}
                  className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/70 text-xs sm:text-sm font-bold text-slate-100 shadow-sm"
                >
                  <Icon className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                  <span>{item.text}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] ms-2 opacity-80" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
