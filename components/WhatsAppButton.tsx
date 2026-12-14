import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import type { Settings } from "@/lib/types";

export default function WhatsAppButton({ general }: { general: Settings["general"] }) {
  return (
    <a href={whatsappLink(general)} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${general.name} on WhatsApp`}
      className="fixed bottom-5 left-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105">
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  );
}
