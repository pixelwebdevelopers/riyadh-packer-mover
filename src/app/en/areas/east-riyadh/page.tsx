import { getDirectionMetadata, DirectionRouteView } from "@/components/DirectionRoutePage";

export const metadata = getDirectionMetadata("east-riyadh", "en");

export default function EnglishEastRiyadhPage() {
  return <DirectionRouteView slug="east-riyadh" lang="en" />;
}
