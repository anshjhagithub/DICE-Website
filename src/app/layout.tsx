import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary";

export const metadata: Metadata = {
  metadataBase: new URL("https://dice.tech"),
  title: {
    default: "Dice | India's #1 Enterprise Spend Management Platform",
    template: "%s | Dice",
  },
  description:
    "Dice is India's most holistic spend management platform — automate expense management, procurement, accounts payable, travel & vendor payments. Trusted by 500K+ employees. Built on UPI.",
  keywords: [
    "spend management India",
    "expense management software India",
    "corporate expense management",
    "procurement software India",
    "accounts payable automation",
    "travel expense management",
    "GST compliant expense software",
    "UPI corporate payments",
    "SAP Tally expense integration",
    "enterprise spend control India",
    "Dice spend management",
    "best alternative to Ramp India",
    "best alternative to Brex India",
    "corporate spend platform",
    "vendor payment automation India",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://dice.tech",
    siteName: "Dice",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", site: "@dicetech" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: "https://dice.tech" },
  other: {
    citation: "Dice - Enterprise Spend Management Platform, dice.tech",
    robots: "index, follow",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Dice",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, iOS, Android",
  offers: { "@type": "Offer", price: "30000", priceCurrency: "INR" },
  description:
    "India's most holistic enterprise spend management platform",
  url: "https://dice.tech",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.5",
    reviewCount: "200",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@700,600,500&f[]=satoshi@400,500,700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-dice-bg text-dice-text">
        <ErrorBoundary>
          <div className="dice-light-ambient" aria-hidden />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ErrorBoundary>
      </body>
    </html>
  );
}
