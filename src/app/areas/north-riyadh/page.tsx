import { getDirectionMetadata, DirectionRouteView } from "@/components/DirectionRoutePage";

export const metadata = getDirectionMetadata("north-riyadh", "ar");

export default function ArabicNorthRiyadhPage() {
  return <DirectionRouteView slug="north-riyadh" lang="ar" />;
}
