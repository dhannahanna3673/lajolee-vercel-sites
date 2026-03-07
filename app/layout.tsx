import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileBar } from "@/components/MobileBar";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lajoleeaesthetic.com"),
  title: {
    default: "LaJolee Aesthetics & Wellness | Medical Spa in Palm Coast, FL",
    template: "%s | LaJolee Aesthetics & Wellness"
  },
  description:
    "Physician-supervised aesthetics and wellness in Palm Coast, Florida offering wrinkle relaxers, facials, weight loss, hormone therapy, and peptide wellness.",
  keywords: [
    "medical spa Palm Coast",
    "wrinkle relaxers Palm Coast",
    "facials Palm Coast",
    "medical weight loss Palm Coast",
    "hormone therapy Palm Coast"
  ],
  openGraph: {
    title: "LaJolee Aesthetics & Wellness",
    description: "Natural results, personalized care in Palm Coast, Florida.",
    url: "https://www.lajoleeaesthetic.com",
    siteName: "LaJolee Aesthetics & Wellness",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <MobileBar />
        <SpeedInsights />
      </body>
    </html>
  );
}
