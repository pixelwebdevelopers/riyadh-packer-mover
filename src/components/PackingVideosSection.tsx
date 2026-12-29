"use client";

import React, { useRef, useState } from "react";
import { Play, Pause, Film, ShieldCheck, PackageCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface PackingVideoItem {
  id: string;
  src: string;
  poster: string;
  title: { en: string; ar: string };
  caption: { en: string; ar: string };
  badge: { en: string; ar: string };
}

const PACKING_VIDEOS: PackingVideoItem[] = [
  {
    id: "packing-1",
    src: "/videos/video-1.mp4",
    poster: "/videos/poster-1.webp",
    title: {
      en: "Multi-Layer Furniture Wrapping",
      ar: "تغليف الأثاث بطبقات الحماية المتعددة",
    },
    caption: {
      en: "Bubble wrap, stretch film & corner guards before loading",
      ar: "تغليف فقاعي واسترتش وحماية للزوايا قبل التحميل في الدينا",
    },
    badge: { en: "Bubble & Stretch", ar: "تغليف فقاعي واسترتش" },
  },
  {
    id: "packing-2",
    src: "/videos/video-2.mp4",
    poster: "/videos/poster-2.webp",
    title: {
      en: "Careful Household Item Packing",
      ar: "تغليف وحفظ مقتنيات المنزل باحترافية",
    },
    caption: {
      en: "Trained crew securing fragile items & living room sets",
      ar: "طاقم مدرب لتأمين الكنب والأجهزة والقطع القابلة للكسر",
    },
    badge: { en: "Zero-Scratch Care", ar: "حماية ضد الخدش" },
  },
  {
    id: "packing-3",
    src: "/videos/video-3.mp4",
    poster: "/videos/poster-3.webp",
    title: {
      en: "Ready-to-Move Box & Room Prep",
      ar: "تجهيز الكراتين والغرف ليوم النقل",
    },
    caption: {
      en: "Organized packing workflow for fast, damage-free shifting",
      ar: "تنظيم وتغليف متكامل يضمن سرعة النقل وسلامة العفش 100%",
    },
    badge: { en: "House Shifting Prep", ar: "تجهيز نقل المنازل" },
  },
  {
    id: "packing-kitchen-1",
    src: "/videos/kitchen-utensils-packing-riyadh-1.mp4",
    poster: "/videos/kitchen-utensils-packing-riyadh-1.webp",
    title: {
      en: "Kitchen Utensils & Glassware Wrapping",
      ar: "تغليف أدوات المطبخ والأواني الزجاجية",
    },
    caption: {
      en: "Riyadh Packer team wrapping plates, cups & kitchenware individually",
      ar: "فريقنا يغلف الصحون والأكواب وأواني المطبخ قطعة بقطعة لمنع الكسر",
    },
    badge: { en: "Kitchenware Care", ar: "تغليف أدوات المطبخ" },
  },
  {
    id: "packing-kitchen-2",
    src: "/videos/kitchen-utensils-packing-riyadh-2.mp4",
    poster: "/videos/kitchen-utensils-packing-riyadh-2.webp",
    title: {
      en: "Cushioned Cookware & Dish Packing",
      ar: "حماية القدور والأطباق داخل كراتين مبطنة",
    },
    caption: {
      en: "Bubble-wrapped cookware & fragile utensils stacked safely in boxes",
      ar: "تبطين الكراتين وتغليف القدور والأدوات الحساسة بالفقاعات قبل الإغلاق",
    },
    badge: { en: "Fragile Kitchen Prep", ar: "حماية الأواني الحساسة" },
  },
  {
    id: "packing-kitchen-3",
    src: "/videos/kitchen-utensils-packing-riyadh-3.mp4",
    poster: "/videos/kitchen-utensils-packing-riyadh-3.webp",
    title: {
      en: "Sealed Kitchen Boxes Ready for Loading",
      ar: "تجهيز وإغلاق كراتين المطبخ ليوم النقل",
    },
    caption: {
      en: "Properly wrapped, labeled & taped kitchen cartons ready for the Dyna",
      ar: "تغليف محكم وترتيب كراتين أدوات المطبخ بالملصقات جاهزة للتحميل",
    },
    badge: { en: "Kitchen Box Sealing", ar: "تجهيز كراتين المطبخ" },
  },
];

interface BilingualText {
  en: string;
  ar: string;
}

interface PackingVideoOverride {
  title?: BilingualText;
  caption?: BilingualText;
  badge?: BilingualText;
}

interface PackingVideosSectionProps {
  /** Use "section" for full-width page bands (e.g. Homepage) and "embedded" inside max-width containers or detail columns */
  variant?: "section" | "embedded";
  className?: string;
  badgeText?: BilingualText;
  titleText?: BilingualText;
  subtitleText?: BilingualText;
  videoOverrides?: PackingVideoOverride[];
}

export const PackingVideosSection: React.FC<PackingVideosSectionProps> = ({
  variant = "section",
  className = "",
  badgeText,
  titleText,
  subtitleText,
  videoOverrides,
}) => {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [playingId, setPlayingId] = useState<string | null>(null);

  const scrollCarousel = (direction: "prev" | "next") => {
    const el = sliderRef.current;
    if (!el) return;
    const step = 280;
    const delta =
      direction === "next"
        ? isAr
          ? -step
          : step
        : isAr
          ? step
          : -step;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  const togglePlay = (id: string) => {
    const target = videoRefs.current[id];
    if (!target) return;

    if (!target.paused) {
      target.pause();
      setPlayingId(null);
      return;
    }

    // Pause any other currently playing video so playback stays smooth on mobile
    Object.entries(videoRefs.current).forEach(([otherId, el]) => {
      if (otherId !== id && el && !el.paused) {
        el.pause();
      }
    });

    target.muted = true;
    const playPromise = target.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setPlayingId(null);
      });
    }
    setPlayingId(id);
  };

  const headerBadge = badgeText ?? {
    en: "Watch Our Packing Crew in Action",
    ar: "شاهد فريقنا على أرض الواقع",
  };
  const headerTitle = titleText ?? {
    en: "Our Team Packing & Wrapping Furniture for House Shifting",
    ar: "فريقنا أثناء تغليف وتجهيز الأثاث لنقل العفش",
  };
  const headerSubtitle = subtitleText ?? {
    en: "Real on-site clips showing our trained movers wrapping sofas, bedroom suites, and household items with bubble wrap, stretch film, and protective padding.",
    ar: "لقطات حقيقية من مواقع العمل توضح دقة طاقمنا في تغليف الكنب والغرف والأجهزة المنزلية باستخدام رولات الفقاعات والاسترتش والكراتين المقواة قبل التحميل.",
  };

  const resolvedVideos = PACKING_VIDEOS.map((item, idx) => {
    const ov = videoOverrides?.[idx];
    return {
      ...item,
      title: ov?.title ?? item.title,
      caption: ov?.caption ?? item.caption,
      badge: ov?.badge ?? item.badge,
    };
  });

  const innerContent = (
    <>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div className="max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/15 border border-[#F5A623]/40 text-[#002B49] text-xs font-black">
            <Film className="w-3.5 h-3.5 text-[#F5A623]" />
            <span>{headerBadge[lang]}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-[#002B49] leading-tight">
            {headerTitle[lang]}
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {headerSubtitle[lang]}
          </p>
        </div>

        {/* Mobile Swipe Hint */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 md:hidden">
          <PackageCheck className="w-4 h-4 text-[#F5A623]" />
          <span>
            {isAr
              ? "اسحب لمشاهدة باقي المقاطع واضغط للتشغيل"
              : "Swipe to view more clips & tap to play"}
          </span>
        </div>

        {/* Desktop & Laptop Carousel Controls */}
        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollCarousel("prev")}
            aria-label={isAr ? "الفيديو السابق" : "Previous videos"}
            className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-[#002B49] text-[#002B49] hover:text-[#F5A623] flex items-center justify-center shadow-sm transition-colors"
          >
            {isAr ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={() => scrollCarousel("next")}
            aria-label={isAr ? "الفيديو التالي" : "Next videos"}
            className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-[#002B49] text-[#002B49] hover:text-[#F5A623] flex items-center justify-center shadow-sm transition-colors"
          >
            {isAr ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive 9:16 Video Peek Carousel (Mobile, Laptop & Desktop) */}
      <div
        ref={sliderRef}
        className="flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory pb-3 ps-1 pe-4 scroll-ps-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="region"
        aria-label={
          isAr
            ? "فيديوهات فريق تغليف ونقل الأثاث"
            : "Furniture packing and wrapping videos"
        }
      >
        {resolvedVideos.map((item) => {
          const isPlaying = playingId === item.id;
          return (
            <div
              key={item.id}
              className="flex-none w-[74%] sm:w-[50%] md:w-[235px] lg:w-[250px] snap-start group rounded-3xl overflow-hidden bg-[#001D33] border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* 9:16 Vertical Video Container */}
              <div
                onClick={() => togglePlay(item.id)}
                className="relative w-full aspect-[9/16] bg-[#001424] cursor-pointer overflow-hidden"
              >
                <video
                  ref={(el) => {
                    videoRefs.current[item.id] = el;
                  }}
                  src={item.src}
                  poster={item.poster}
                  muted
                  playsInline
                  loop
                  preload="none"
                  onEnded={() => setPlayingId(null)}
                  className="w-full h-full object-cover"
                  aria-label={item.title[lang]}
                >
                  <track kind="captions" src="/videos/captions.vtt" srcLang="en" label="Captions" />
                </video>

                {/* Top Badge */}
                <div className="absolute top-3 start-3 z-10 pointer-events-none">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#002B49]/85 backdrop-blur-sm text-[#F5A623] text-[11px] font-black border border-white/15">
                    <ShieldCheck className="w-3 h-3" />
                    <span>{item.badge[lang]}</span>
                  </span>
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#001424]/90 via-transparent to-black/20 pointer-events-none" />

                {/* Center Play/Pause Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay(item.id);
                  }}
                  aria-label={
                    isPlaying
                      ? isAr
                        ? `إيقاف ${item.title.ar}`
                        : `Pause ${item.title.en}`
                      : isAr
                        ? `تشغيل ${item.title.ar}`
                        : `Play ${item.title.en}`
                  }
                  className={`absolute inset-0 m-auto w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200 shadow-xl ${
                    isPlaying
                      ? "bg-[#002B49]/70 text-white opacity-0 group-hover:opacity-100 focus:opacity-100"
                      : "bg-[#F5A623] hover:bg-[#ffba42] text-[#002B49] scale-100 hover:scale-105"
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 fill-current" />
                  ) : (
                    <Play className="w-6 h-6 fill-current ms-0.5" />
                  )}
                </button>

                {/* Bottom Caption Inside 9:16 Frame */}
                <div className="absolute bottom-0 inset-x-0 p-4 z-10 pointer-events-none space-y-1">
                  <h3 className="text-sm sm:text-base font-black text-white leading-snug">
                    {item.title[lang]}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-200 leading-relaxed">
                    {item.caption[lang]}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );

  if (variant === "embedded") {
    return (
      <section
        className={`bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-sm ${className}`}
      >
        {innerContent}
      </section>
    );
  }

  return (
    <section className={`py-14 sm:py-20 bg-slate-50 border-y border-slate-200/70 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">{innerContent}</div>
    </section>
  );
};
