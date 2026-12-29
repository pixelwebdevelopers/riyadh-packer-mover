import React from "react";
import { SITE_CONFIG } from "@/config/site";

export const StructuredData: React.FC = () => {
  const masterGraph = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. WebSite Entity (Google Site Name Specification)
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.baseUrl}/#website`,
        "url": SITE_CONFIG.baseUrl,
        "name": "Riyadh Movers & Packers",
        "alternateName": [
          "شركة نقل عفش بالرياض",
          "Riyadh Movers and Packers",
          "Riyadh Packers Movers",
          "دينا نقل عفش بالرياض",
          "شركة نقل اثاث بالرياض"
        ],
        "description":
          "Premier bilingual residential and corporate relocation service in Riyadh, Saudi Arabia. Certified master carpenters, enclosed Dyna trucks, and 24/7 service.",
        "inLanguage": ["en-US", "ar-SA"],
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": ["h1", "h2", "main p"]
        },
        "publisher": {
          "@id": `${SITE_CONFIG.baseUrl}/#movingcompany`
        }
      },

      // 2. LocalBusiness / MovingCompany Entity (Main Authority Grounding)
      {
        "@type": ["MovingCompany", "LocalBusiness"],
        "@id": `${SITE_CONFIG.baseUrl}/#movingcompany`,
        "name": "شركة نقل عفش بالرياض - Riyadh Packers Movers",
        "legalName": SITE_CONFIG.legalName,
        "alternateName": [
          "نقل عفش بالرياض",
          "شركة نقل اثاث بالرياض",
          "دينا نقل عفش بالرياض",
          "ارقام دينا نقل عفش الرياض",
          "Riyadh Movers Packers",
          "Riyadh Relocation Services"
        ],
        "image": `${SITE_CONFIG.baseUrl}/images/hero-movers.jpg`,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE_CONFIG.baseUrl}/images/logo.png`,
          "width": "260",
          "height": "64"
        },
        "telephone": `+${SITE_CONFIG.phoneRaw}`,
        "url": SITE_CONFIG.baseUrl,
        "priceRange": "$$",
        "currenciesAccepted": "SAR",
        "paymentAccepted": "Cash, Credit Card, Bank Transfer, Mada, STC Pay",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": SITE_CONFIG.location.streetAddress,
          "addressLocality": SITE_CONFIG.location.city,
          "addressRegion": SITE_CONFIG.location.region,
          "postalCode": SITE_CONFIG.location.postalCode,
          "addressCountry": "SA"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": SITE_CONFIG.location.lat,
          "longitude": SITE_CONFIG.location.lng
        },
        "hasMap": "https://maps.google.com/?q=Riyadh+Saudi+Arabia",
        // Knowledge Graph Entity Disambiguation (Princeton/Georgia Tech GEO benchmark)
        "sameAs": [
          SITE_CONFIG.crunchbaseUrl,
          "https://www.wikidata.org/wiki/Q3692", // Riyadh entity
          "https://en.wikipedia.org/wiki/Riyadh",
          "https://www.wikidata.org/wiki/Q1148810", // Moving company entity
          "https://en.wikipedia.org/wiki/Moving_company",
          "https://www.wikidata.org/wiki/Q858" // Saudi Arabia entity
        ],
        "knowsAbout": [
          "Residential Villa Relocation",
          "Apartment Moving",
          "IKEA Furniture Assembly & Disassembly",
          "Master Carpentry",
          "Split AC Removal and Installation",
          "Freon Gas Preservation",
          "Heavy-Duty Multi-Layer Protective Packing",
          "Closed Dyna Moving Trucks",
          "Jumbo 6-Meter Dyna Cargo Transport",
          "Intercity Relocation Across Saudi Arabia",
          "نقل عفش بالرياض",
          "شركة نقل اثاث بالرياض",
          "فك وتركيب غرف نوم وايكيا",
          "تغليف كرتوني وفقاعي أصلي",
          "دينا نقل عفش مقفلة"
        ],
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
          {
            "@type": "City",
            "name": "Riyadh",
            "sameAs": "https://www.wikidata.org/wiki/Q3692"
          },
          { "@type": "AdministrativeArea", "name": "Central Riyadh" },
          { "@type": "AdministrativeArea", "name": "North Riyadh" },
          { "@type": "AdministrativeArea", "name": "East Riyadh" },
          { "@type": "AdministrativeArea", "name": "West Riyadh" },
          { "@type": "AdministrativeArea", "name": "South Riyadh" },
          { "@type": "Place", "name": "Al Malqa (حي الملقا)" },
          { "@type": "Place", "name": "Al Yasmin (حي الياسمين)" },
          { "@type": "Place", "name": "Hittin (حي حطين)" },
          { "@type": "Place", "name": "Al Narjis (حي النرجس)" },
          { "@type": "Place", "name": "Al Sahafa (حي الصحافة)" },
          { "@type": "Place", "name": "Al Olaya (حي العليا)" },
          { "@type": "Place", "name": "Al Rawdah (حي الروضة)" },
          { "@type": "Place", "name": "Al Nakheel (حي النخيل)" },
          { "@type": "Place", "name": "Dhahiat Laban (ضاحية لبن)" },
          { "@type": "Place", "name": "Al Hamra (حي الحمراء)" },
          { "@type": "AdministrativeArea", "name": "Riyadh Province (منطقة الرياض)" },
          { "@type": "City", "name": "Jeddah" },
          { "@type": "City", "name": "Dammam" },
          { "@type": "City", "name": "Al Khobar" },
          { "@type": "City", "name": "Buraidah" },
          { "@type": "City", "name": "Abha" },
          { "@type": "City", "name": "Al Kharj" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "قائمة باقات وخدمات نقل العفش بالرياض",
          "itemListElement": [
            {
              "@type": "Offer",
              "name": "Studio / 1-Bedroom Flat Moving",
              "description": "دينا مقفلة + عمال تحميل + فك وتركيب سرير ودولاب",
              "priceSpecification": {
                "@type": "PriceSpecification",
                "price": "350",
                "minPrice": "300",
                "maxPrice": "450",
                "priceCurrency": "SAR"
              }
            },
            {
              "@type": "Offer",
              "name": "2-Bedroom Apartment Moving",
              "description": "دينا مقفلة 4.5م + 3 عمال + نجار فك وتركيب غرف نوم ومطابخ",
              "priceSpecification": {
                "@type": "PriceSpecification",
                "price": "550",
                "minPrice": "450",
                "maxPrice": "650",
                "priceCurrency": "SAR"
              }
            },
            {
              "@type": "Offer",
              "name": "3-Bedroom Apartment Moving",
              "description": "دينا مقفلة أو اثنتين + 4 عمال + نجار متخصص + تغليف للأثاث الحساس",
              "priceSpecification": {
                "@type": "PriceSpecification",
                "price": "800",
                "minPrice": "650",
                "maxPrice": "950",
                "priceCurrency": "SAR"
              }
            },
            {
              "@type": "Offer",
              "name": "Full Villa Relocation Service",
              "description": "أسطول دينا مقفلة + طاقم نجارين وعمال متكامل + تغليف شامل وضمان",
              "priceSpecification": {
                "@type": "PriceSpecification",
                "price": "2000",
                "minPrice": "1500",
                "maxPrice": "2800",
                "priceCurrency": "SAR"
              }
            },
            {
              "@type": "Offer",
              "name": "Split AC Removal & Installation",
              "description": "فني تكييف متخصص لفك وتركيب مكيفات سبليت مع حبس الفريون",
              "priceSpecification": {
                "@type": "PriceSpecification",
                "price": "150",
                "minPrice": "120",
                "maxPrice": "180",
                "priceCurrency": "SAR"
              }
            }
          ]
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(masterGraph) }}
    />
  );
};

export const HomeStructuredData: React.FC = () => {
  const homeGraph = {
    "@context": "https://schema.org",
    "@graph": [
      // 3. Primary Moving Service Package (Product type required by Google Review Snippets <parent_node>)
      {
        "@type": "Product",
        "@id": `${SITE_CONFIG.baseUrl}/#moving-package`,
        "name": "نقل عفش بالرياض — باقة النقل والتغليف المتكاملة",
        "description": "خدمة نقل عفش وأثاث متكاملة في الرياض تشمل دينا مقفلة ومبطنة، نجارين فك وتركيب غرف النوم وايكيا، وتغليف فقاعي وكرتوني.",
        "image": `${SITE_CONFIG.baseUrl}/images/hero-movers.jpg`,
        "brand": {
          "@type": "Brand",
          "name": "Riyadh Packers Movers"
        },
        "offers": {
          "@type": "AggregateOffer",
          "url": SITE_CONFIG.baseUrl,
          "priceCurrency": "SAR",
          "lowPrice": "300",
          "highPrice": "2800",
          "offerCount": "5",
          "availability": "https://schema.org/InStock"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "850",
          "reviewCount": "4"
        },
        "review": [
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "أبو فهد القحطاني" },
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            "reviewBody": "تجربة نقل فيلا من حي الياسمين إلى الملقا تمت بكل احترافية. النجار ممتاز في فك غرف النوم الإيطالية والمطابخ."
          },
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "م. سلطان الشمري" },
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            "reviewBody": "التزام رائع بالمواعيد، طلبت دينا نقل عفش ووصلتني في نصف ساعة. دينا مقفلة ونظيفة جداً وسعرهم مناسب."
          },
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "أم عبد الله الدوسري" },
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            "reviewBody": "فكوا 4 مكيفات سبليت وركبوها في الشقة الجديدة مع اختبار التبريد. خدمة ممتازة وأسعار واضحة."
          },
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "عبد العزيز التميمي" },
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            "reviewBody": "تم نقل مكتب الشركة بالكامل خلال عطلة نهاية الأسبوع دون تعطيل الموظفين."
          }
        ]
      },

      // 4. FAQPage Entity (Direct Extraction for Perplexity, ChatGPT & Google AI Overviews)
      {
        "@type": "FAQPage",
        "@id": `${SITE_CONFIG.baseUrl}/#faq`,
        "mainEntity": [
          {
            "@type": "Question",
            "name": "كم سعر نقل العفش داخل الرياض لعام 2027؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "يبدأ سعر نقل العفش في الرياض من 300 إلى 450 ريال للاستوديو والغرفة الواحدة، ومن 450 إلى 650 ريال لشقة غرفتين وصالة، ومن 650 إلى 950 ريال لشقة 3 غرف وصالة، ويبدأ من 1,500 إلى 2,800+ ريال للفلل الكبيرة. السعر يشمل سيارة دينا مقفلة، عمال تحميل مدربين، ونجار فك وتركيب."
            }
          },
          {
            "@type": "Question",
            "name": "هل توفرون سيارات دينا نقل عفش مقفلة بالرياض؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "نعم، جميع سيارات الأسطول لدينا هي دينا صندوق مقفل ومبطن بالكامل لحماية الأثاث والمفروشات من حرارة الشمس الشديدة، عواصف الغبار، والأمطار أثناء التنقل في شوارع الرياض وخارجها."
            }
          },
          {
            "@type": "Question",
            "name": "هل تشمل الخدمة نجار فك وتركيب أثاث ايكيا والمطابخ؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "نعم، يتضمن فريق العمل نجارين معتمدين متخصصين في فك وإعادة تركيب دواليب وأسرة ايكيا، غرف النوم الإيطالية والوطنية، والمطابخ التفصيل والجاهزة مع قص الرخام وضبط الميزان."
            }
          },
          {
            "@type": "Question",
            "name": "كيف يتم التعامل مع مكيفات السبليت أثناء نقل العفش؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "يتولى فني تكييف معتمد عملية حبس غاز الفريون داخل وحدة الكومبروسر الخارجية قبل فك المواسير النحاسية لمنع أي تسريب، ثم يعاد تركيب المكيف وتمديد المواسير والتأكد من كفاءة التبريد في المنزل الجديد."
            }
          },
          {
            "@type": "Question",
            "name": "هل تقدمون ضماناً ضد الخدش والكسر أثناء النقل؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "نعم، نلتزم بتقديم ضمان كامل وسلامة تامة لجميع قطع الأثاث والأجهزة الكهربائية ضد الخدوش أو الكسر بفضل استخدام مواد تغليف أصلية عالية الكثافة وطرق تحميل مدروسة."
            }
          },
          {
            "@type": "Question",
            "name": "How much does furniture moving cost in Riyadh in 2027?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Furniture moving in Riyadh starts at 300–450 SAR for a studio or single room, 450–650 SAR for a 2-bedroom apartment, 650–950 SAR for a 3-bedroom apartment, and 1,500–2,800+ SAR for detached villas. Quotes include a closed Dyna truck, loading crew, and master carpentry."
            }
          },
          {
            "@type": "Question",
            "name": "Which Riyadh districts and Saudi cities do you cover?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Riyadh Packers Movers covers all 5 Riyadh zones (Central, North, East, West, and South Riyadh including Al Malqa, Olaya, KAFD, Diplomatic Quarter, Qurtubah, Al Rimal, Dhahrat Laban, and Al Aziziyah) with 20–30 minute dispatch, plus daily intercity routes to Jeddah, Dammam, Qassim, Abha, and Al Kharj."
            }
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(homeGraph) }}
    />
  );
};
