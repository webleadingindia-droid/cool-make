import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { getSettings } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { seo, general } = await getSettings();
  return {
    metadataBase: new URL(siteUrl(general)),
    title: seo.title,
    description: seo.description,
    alternates: { canonical: "/" },
    openGraph: { title: seo.title, description: seo.description, url: "/", siteName: general.name, type: "website", images: [{ url: seo.ogImage, width: 1200, height: 1170, alt: general.name }] },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [seo.ogImage] },
  };
}

export async function generateViewport(): Promise<Viewport> {
  const { seo } = await getSettings();
  return { themeColor: seo.themeColor, width: "device-width", initialScale: 1 };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { seo, general } = await getSettings();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: general.name,
    description: seo.description,
    telephone: general.phone,
    email: general.email,
    url: siteUrl(general),
  };
  return (
    <html lang="en">
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
