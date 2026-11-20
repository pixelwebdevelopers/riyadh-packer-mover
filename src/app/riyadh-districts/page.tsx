import { Metadata } from "next";
import { DistrictsPageContent } from "./DistrictsPageContent";

export const metadata: Metadata = {
  title: "Riyadh Districts Moving Coverage 24/7 | Fast 25-Min Dispatch",
  description:
    "24/7 furniture moving and relocation service covering all Riyadh municipal sectors: North Riyadh, East Riyadh, Central & Diplomatic Quarter, West Riyadh, South Riyadh, and Diriyah. Fast 25-30 min arrival. Call 0530328860.",
  keywords: [
    "movers north riyadh",
    "movers east riyadh",
    "movers olaya riyadh",
    "furniture moving malqa",
    "نقل عفش شمال الرياض",
    "نقل عفش شرق الرياض",
    "نقل عفش جنوب الرياض",
    "نقل عفش غرب الرياض",
    "نقل عفش حي الملقا",
    "نقل عفش حي الياسمين",
    "نقل عفش حي الروضة",
    "دينا نقل عفش احياء الرياض",
  ],
  alternates: {
    canonical: "https://riyadhmoverspackers.com/riyadh-districts",
  },
};

export default function RiyadhDistrictsPage() {
  return <DistrictsPageContent />;
}
