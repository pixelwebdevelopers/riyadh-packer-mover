import { getDirectionMetadata, DirectionRouteView } from "@/components/DirectionRoutePage";

export const metadata = getDirectionMetadata("west-riyadh", "ar");

export default function ArabicWestRiyadhPage() {
  return <DirectionRouteView slug="west-riyadh" lang="ar" />;
}
