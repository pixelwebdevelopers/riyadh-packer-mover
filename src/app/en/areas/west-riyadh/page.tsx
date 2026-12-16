import { getDirectionMetadata, DirectionRouteView } from "@/components/DirectionRoutePage";

export const metadata = getDirectionMetadata("west-riyadh", "en");

export default function EnglishWestRiyadhPage() {
  return <DirectionRouteView slug="west-riyadh" lang="en" />;
}
