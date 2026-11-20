import React from "react";

export const StructuredData: React.FC = () => {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "MovingCompany",
    "name": "شركة نقل عفش بالرياض - Riyadh Movers & Packers",
    "alternateName": [
      "نقل عفش بالرياض",
      "شركة نقل اثاث بالرياض",
      "دينا نقل عفش بالرياض",
      "Riyadh Movers Packers"
    ],
    "image": "https://riyadhmoverspackers.com/images/hero-movers.jpg",
    "logo": "https://riyadhmoverspackers.com/images/logo.png",
    "telephone": "+966530328860",
    "url": "https://riyadhmoverspackers.com",
    "priceRange": "$$",
    "currenciesAccepted": "SAR",
    "paymentAccepted": "Cash, Credit Card, Bank Transfer, Mada, STC Pay",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "King Fahd Road, Al Olaya",
      "addressLocality": "Riyadh",
      "addressRegion": "Riyadh Province",
      "postalCode": "12211",
      "addressCountry": "SA"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 24.7136,
      "longitude": 46.6753
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Riyadh" },
      { "@type": "Place", "name": "Al Malqa" },
      { "@type": "Place", "name": "Al Sahafa" },
      { "@type": "Place", "name": "Al Yasmin" },
      { "@type": "Place", "name": "Al Rawdah" },
      { "@type": "Place", "name": "Al Hamra" },
      { "@type": "Place", "name": "Al Olaya" },
      { "@type": "Place", "name": "Dhahiat Laban" },
      { "@type": "Place", "name": "Al Shifa" }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "850",
      "bestRating": "5",
      "worstRating": "1"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "خدمات نقل العفش والأثاث بالرياض",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "نقل عفش الشقق والفلل مع الفك والتركيب والتغليف بالرياض"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "دينا نقل عفش مجهزة ومقفلة بالرياض"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "فك وتركيب وصيانة مكيفات السبلت"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "نقل مكاتب وشركات تجارية بالرياض"
          }
        }
      ]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "كم سعر نقل العفش داخل الرياض؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "تعتمد تكلفة نقل العفش على حجم السكن (عدد الغرف)، عدد سيارات الدينا المطلوبة، الطابق ووجود مصعد، وما إذا كنت تحتاج فك وتركيب مكيفات وتغليف شامل. تبدأ أسعار الشقق الصغيرة عادة من 300 إلى 500 ريال، بينما الفلل الكبيرة يتم تحديدها بدقة بعد المعاينة، ونضمن دائماً تقديم أفضل وأرخص سعر في الرياض."
        }
      },
      {
        "@type": "Question",
        "name": "هل توفرون سيارات دينا نقل عفش مقفلة؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "نعم، كافة شاحناتنا وسيارات الدينا لدينا مقفلة ومجهزة من الداخل ببطانات قماشية وأحزمة تثبيت خاصة لحماية الأثاث تماماً من حرارة شمس الرياض، الغبار، الأمطار، ومطبات الطرق."
        }
      },
      {
        "@type": "Question",
        "name": "هل لديكم نجارون لفك وتركيب أثاث ايكيا والمطابخ؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "بالتأكيد، لدينا طاقم من أمهر النجارين المتخصصين في فك وتركيب جميع أنواع غرف النوم الوطنية والأجنبية، وأثاث ايكيا، والمطابخ الجاهزة والتفصيل، بالإضافة لفنيين لتركيب الستائر والشاشات."
        }
      },
      {
        "@type": "Question",
        "name": "هل تقدمون ضماناً على سلامة الأثاث أثناء النقل؟",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "نعم، نتحمل المسؤولية الكاملة ونقدم ضماناً معتمداً على سلامة كافة القطع المنقولة ضد أي خدش أو كسر بفضل استخدام مواد تغليف أصلية وطرق تحميل مدروسة."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
};
