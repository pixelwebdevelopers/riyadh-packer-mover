import { getDirectionMetadata, DirectionRouteView } from "@/components/DirectionRoutePage";

export const metadata = getDirectionMetadata("south-riyadh", "en");

export default function EnglishSouthRiyadhPage() {
  return <DirectionRouteView slug="south-riyadh" lang="en" />;
}
