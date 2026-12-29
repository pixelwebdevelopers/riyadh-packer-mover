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
  crunchbaseUrl: "https://www.crunchbase.com/organization/riyadh-mover-packer",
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
  currentLang: "en" | "ar" = "ar"
) => {
  const cleanPath = path.replace(/^\/(ar|en)(\/|$)/, "/").replace(/\/$/, "");
  const arPath = cleanPath === "" ? "" : cleanPath;
  const arUrl = `${SITE_CONFIG.baseUrl}${arPath}`;
  const enUrl = `${SITE_CONFIG.baseUrl}/en${arPath}`;

  return {
    canonical: currentLang === "en" ? enUrl : arUrl,
    languages: {
      "ar-SA": arUrl,
      "en-US": enUrl,
      "x-default": arUrl,
    },
  };
};

export const buildSocialMeta = ({
  title,
  description,
  path,
  lang = "ar",
  image = "/images/hero-movers.jpg",
}: {
  title: string;
  description: string;
  path: string;
  lang?: "en" | "ar";
  image?: string;
}) => {
  const cleanPath = path.replace(/^\/(ar|en)(\/|$)/, "/");
  const normalized = cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`;
  const suffix = normalized === "/" ? "" : normalized;
  const url =
    lang === "en"
      ? `${SITE_CONFIG.baseUrl}/en${suffix}`
      : `${SITE_CONFIG.baseUrl}${suffix}`;
  const siteName =
    lang === "ar" ? "شركة نقل عفش بالرياض" : "Riyadh Movers & Packers";
  const locale = lang === "ar" ? "ar_SA" : "en_US";

  return {
    openGraph: {
      title,
      description,
      url,
      siteName,
      locale,
      type: "website" as const,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [image],
    },
  };
};
