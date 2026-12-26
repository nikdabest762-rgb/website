import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/manrope";
import "./globals.css";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import MobileActionBar from "@/components/ui/MobileActionBar";
import FireGnome from "@/components/gnome/FireGnome";
import AmbientAudio from "@/components/audio/AmbientAudio";
import CozyMood from "@/components/mood/CozyMood";
import QuoteBox from "@/components/forms/QuoteBox";
import JsonLd from "@/components/ui/JsonLd";
import { site } from "@/lib/site";
import { localBusinessSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Upper Edgee | Chimney Sweep & Fireplace Service in Arizona",
    template: "%s",
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: site.url,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Upper Edgee Property Services logo" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0b0a09",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <head>
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh bg-ink text-cream">
        <JsonLd data={localBusinessSchema()} />
        <CozyMood />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FireGnome />
        <AmbientAudio />
        <MobileActionBar />
        <QuoteBox />
      </body>
    </html>
  );
}
