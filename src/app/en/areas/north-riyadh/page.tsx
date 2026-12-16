import { getDirectionMetadata, DirectionRouteView } from "@/components/DirectionRoutePage";

export const metadata = getDirectionMetadata("north-riyadh", "en");

export default function EnglishNorthRiyadhPage() {
  return <DirectionRouteView slug="north-riyadh" lang="en" />;
}
