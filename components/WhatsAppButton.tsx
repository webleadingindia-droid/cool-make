import { MessageCircle, Phone } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import type { Settings } from "@/lib/types";

export default function WhatsAppButton({ general }: { general: Settings["general"] }) {
  const base =
    "fixed left-5 z-40 grid h-14 w-14 place-items-center rounded-full text-white shadow-lg transition hover:scale-105";

  return (
    <>
      {/* Call button */}
      <a
        href={`tel:${general.phone.replace(/[^\d+]/g, "")}`}
        aria-label={`Call ${general.name}`}
        className={`${base} bottom-24 bg-[#D94F14]`}
      >
        <Phone size={24} aria-hidden="true" />
      </a>

      {/* WhatsApp button */}
      <a
        href={whatsappLink(general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${general.name} on WhatsApp`}
        className={`${base} bottom-5 bg-[#25D366]`}
      >
        <MessageCircle size={26} aria-hidden="true" />
      </a>
    </>
  );
}