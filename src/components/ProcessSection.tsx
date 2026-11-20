"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export const ProcessSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="process" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-block text-xs uppercase tracking-wider font-extrabold text-brand-primary bg-brand-primary-subtle px-3.5 py-1.5 rounded-full border border-blue-100">
            {t.process.tagline}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-textUi-main">
            {t.process.title}
          </h2>
          <p className="text-textUi-body text-base sm:text-lg">
            {t.process.subtitle}
          </p>
        </div>

        {/* 4 Steps Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {t.process.steps.map((st, idx) => (
            <div
              key={idx}
              className="relative bg-slate-50 hover:bg-white rounded-2xl p-6 border border-borderUi-subtle shadow-custom-sm hover:shadow-custom-md transition-all group"
            >
              {/* Step Number Badge */}
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-amber-500 mb-3">
                {st.stepNumber}
              </div>

              <h3 className="text-lg font-bold text-textUi-main mb-2">
                {st.title}
              </h3>

              <p className="text-textUi-body text-xs sm:text-sm leading-relaxed">
                {st.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
