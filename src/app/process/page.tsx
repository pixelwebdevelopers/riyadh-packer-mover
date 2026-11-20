import { Metadata } from "next";
import { ProcessPageContent } from "./ProcessPageContent";

export const metadata: Metadata = {
  title: "Our 4-Step Moving Process in Riyadh | How Relocation Works",
  description:
    "Discover how our stress-free 4-step relocation protocol works: booking & survey, precision dismantling & multi-layer packing, enclosed Dyna transit, and complete reassembly in Riyadh. Call 0530328860.",
  keywords: [
    "moving process riyadh",
    "how to move in riyadh",
    "furniture relocation steps",
    "طريقة نقل العفش بالرياض",
    "خطوات نقل الاثاث",
    "كيف يتم نقل العفش",
  ],
  alternates: {
    canonical: "https://riyadhmoverspackers.com/process",
  },
};

export default function ProcessPage() {
  return <ProcessPageContent />;
}
