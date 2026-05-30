import TwoDDesignsView from "@/components/archive-os/TwoDDesignsView";
import { getTwoDSubcategories } from "@/lib/archive";

export const metadata = {
  title: "2D Designs | Syed Ali Fathima"
};

export default function TwoDDesignsPage() {
  return <TwoDDesignsView categories={getTwoDSubcategories()} />;
}
