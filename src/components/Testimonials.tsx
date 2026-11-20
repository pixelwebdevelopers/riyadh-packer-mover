"use client";

import React from "react";
import { Star, Quote, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const Testimonials: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="py-20 bg-surface-alt relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-brand-primary bg-brand-primary-subtle px-3.5 py-1.5 rounded-full border border-blue-100">
            {t.testimonials.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-textUi-main">
            {t.testimonials.title}
          </h2>
          <p className="text-textUi-body text-base sm:text-lg">
            {t.testimonials.subtitle}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.testimonials.reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-borderUi-subtle shadow-custom-sm flex flex-col justify-between"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(rev.stars)].map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-textUi-body text-xs sm:text-sm leading-relaxed italic mb-4">
                  "{rev.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="font-bold text-sm text-textUi-main">
                  {rev.name}
                </p>
                <p className="text-xs text-textUi-muted">
                  {rev.location}
                </p>
                <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-brand-primary text-[11px] font-semibold">
                  <CheckCircle2 className="w-3 h-3 text-brand-primary" />
                  <span>{rev.service}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
