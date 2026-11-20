import { Metadata } from "next";
import { FleetPageContent } from "./FleetPageContent";

export const metadata: Metadata = {
  title: "Dyna Moving Trucks in Riyadh | Enclosed & Padded Moving Fleet",
  description:
    "Explore our modern fleet of closed and padded Dyna trucks in Riyadh. Jumbo 6m Dyna, medium 4.5m trucks, and express Wanait pickups for safe villa, apartment, and office moving. 25-30 min arrival. Call 0530328860.",
  keywords: [
    "dyna moving truck riyadh",
    "closed dyna riyadh",
    "wanait moving truck riyadh",
    "furniture moving dyna riyadh",
    "دينا نقل عفش بالرياض",
    "دينا مقفلة نقل اثاث",
    "ونيت نقل عفش بالرياض",
    "ارقام دينا نقل عفش",
    "اسطول سيارات نقل اثاث الرياض",
  ],
  alternates: {
    canonical: "https://riyadhmoverspackers.com/fleet",
  },
};

export default function FleetPage() {
  return <FleetPageContent />;
}
