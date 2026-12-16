import { getDirectionMetadata, DirectionRouteView } from "@/components/DirectionRoutePage";

export const metadata = getDirectionMetadata("south-riyadh", "ar");

export default function ArabicSouthRiyadhPage() {
  return <DirectionRouteView slug="south-riyadh" lang="ar" />;
}
