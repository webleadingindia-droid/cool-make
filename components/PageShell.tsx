import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import BackToTop from "./BackToTop";

export default function PageShell({ children }: { children: ReactNode }) {
  return (<><Header /><main>{children}</main><Footer /><WhatsAppButton /><BackToTop /></>);
}
