/**
 * Centralized Site & SEO Configuration
 * Easily configure your production domain and branding
 */

const getBaseUrl = (): string => {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  // Official production domain
  return "https://riyadhmoverpacker.com";
};

export const SITE_CONFIG = {
  name: {
    en: "Riyadh Packers Movers",
    ar: "شركة نقل عفش بالرياض",
  },
  legalName: "Riyadh Packers Movers Logistics Services",
  baseUrl: getBaseUrl(),
  phoneRaw: "966530328860",
  phoneFormatted: "+966 53 032 8860",
  whatsappFormatted: "0530328860",
  location: {
    city: "Riyadh",
    country: "Saudi Arabia",
    region: "Riyadh Province",
    postalCode: "12211",
    streetAddress: "King Fahd Road, Al Olaya",
    lat: 24.7136,
    lng: 46.6753,
  },
};

export const getCanonicalUrl = (path: string = ""): string => {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_CONFIG.baseUrl}${cleanPath === "/" ? "" : cleanPath}`;
};

export const getLanguageAlternates = (
  path: string = "",
  currentLang: "en" | "ar" = "en"
) => {
  const cleanPath = path.replace(/^\/ar(\/|$)/, "/").replace(/\/$/, "");
  const enPath = cleanPath === "" ? "" : cleanPath;
  const enUrl = `${SITE_CONFIG.baseUrl}${enPath}`;
  const arUrl = `${SITE_CONFIG.baseUrl}/ar${enPath}`;

  return {
    canonical: currentLang === "ar" ? arUrl : enUrl,
    languages: {
      "en-US": enUrl,
      "ar-SA": arUrl,
      "x-default": enUrl,
    },
  };
};
