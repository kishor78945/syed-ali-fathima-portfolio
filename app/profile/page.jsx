import ProfileView from "@/components/archive-os/ProfileView";
import { ENTITY } from "@/lib/data";

export const metadata = {
  title: "Profile | Syed Ali Fathima"
};

export default function ProfilePage() {
  return <ProfileView entity={ENTITY} />;
}

