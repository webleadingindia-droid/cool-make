"use client";
import { ArrowRight } from "lucide-react";

export default function EnquiryButton({ service, className = "" }: { service: string; className?: string }) {
  const go = () => {
    window.dispatchEvent(new CustomEvent("select-service", { detail: service }));
    const el = document.getElementById("contact");
    if (el) { el.scrollIntoView({ behavior: "smooth" }); history.replaceState(null, "", "#contact"); }
    else window.location.href = "/#contact";
  };
  return (
    <button type="button" onClick={go} className={`inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0689c4] ${className}`}>
      Get Enquiry <ArrowRight size={14} aria-hidden="true" />
    </button>
  );
}
