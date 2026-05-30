import ContactView from "@/components/archive-os/ContactView";
import { CONTACT } from "@/lib/data";

export const metadata = {
  title: "Contact | Syed Ali Fathima"
};

export default function ContactPage() {
  return <ContactView contact={CONTACT} />;
}
