import { getDirectionMetadata, DirectionRouteView } from "@/components/DirectionRoutePage";

export const metadata = getDirectionMetadata("east-riyadh", "ar");

export default function ArabicEastRiyadhPage() {
  return <DirectionRouteView slug="east-riyadh" lang="ar" />;
}
