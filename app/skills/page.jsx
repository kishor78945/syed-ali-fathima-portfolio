import SkillsView from "@/components/archive-os/SkillsView";
import { SKILLS } from "@/lib/data";

export const metadata = {
  title: "Skills | Syed Ali Fathima"
};

export default function SkillsPage() {
  return <SkillsView skills={SKILLS} />;
}
