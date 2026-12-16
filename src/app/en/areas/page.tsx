import { Metadata } from "next";
import { AreasHubContent } from "@/app/areas/AreasHubContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";
import { getPublishedDistrictSummaries } from "@/data/districtsData";

export const metadata: Metadata = {
  title: "Riyadh Districts Covered | 24/7 Movers Across All 97 Neighborhoods",
  description:
    "Explore moving and packing coverage across all 5 Riyadh zones: Al Malqa, Al Yasmin, Hittin, Al Olaya, Al Rawdah, Qurtubah, Dhahrat Laban, and more. 20-min dispatch. Call 0530328860.",
  alternates: getLanguageAlternates("/areas", "en"),
  openGraph: {
    title: "Riyadh Districts Covered | 24/7 Movers & Packers",
    description:
      "Full coverage across North, East, West, Central, and South Riyadh with closed Dyna trucks, carpenters, and packing.",
    url: `${SITE_CONFIG.baseUrl}/areas`,
    siteName: "Riyadh Movers & Packers",
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/riyadh-skyline.jpg", width: 1200, height: 630, alt: "Riyadh Districts Moving Coverage" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Riyadh Districts Covered | 24/7 Movers & Packers",
    description: "20-minute moving truck dispatch across all Riyadh neighborhoods.",
    images: ["/images/riyadh-skyline.jpg"],
  },
};

export default function AreasHubPage() {
  return <AreasHubContent districtsList={getPublishedDistrictSummaries()} />;
}
