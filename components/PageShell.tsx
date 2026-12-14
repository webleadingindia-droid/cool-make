import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import BackToTop from "./BackToTop";
import { getSettings } from "@/lib/content";

export default async function PageShell({ children }: { children: ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <Header general={s.general} nav={s.nav.items} />
      <main>{children}</main>
      <Footer general={s.general} footer={s.footer} />
      <WhatsAppButton general={s.general} />
      <BackToTop />
    </>
  );
}
