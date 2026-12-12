import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { SITE } from "@/data/site";

const title = "Cold Make | Industrial Refrigeration, Cold Storage & HVAC Solutions";
const description = "Cold Make provides cold storage, industrial refrigeration, commercial cooling, HVAC installation, and maintenance solutions for businesses and industries.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  alternates: { canonical: "/" }, // placeholder canonical: update SITE.url in data/site.ts
  openGraph: { title, description, url: "/", siteName: "COLD MAKE", type: "website", images: [{ url: "/images/hero.jpg", width: 1200, height: 1170, alt: "COLD MAKE cold storage" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/hero.jpg"] },
};
export const viewport: Viewport = { themeColor: "#062C30", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "COLD MAKE",
  description,
  telephone: SITE.phone,
  email: SITE.email,
  url: SITE.url,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
