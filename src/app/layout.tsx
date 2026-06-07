import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Buccola Landscape Services | Professional Landscaping in Anaheim, CA",
  description:
    "Buccola Landscape Services offers professional landscaping, landscape design, tree care, irrigation, hardscaping, and commercial landscaping services in Anaheim, Orange County & Southern California. Licensed CA contractor with 51+ years of excellence. Call (714) 630-4868.",
  keywords: [
    "landscaping Anaheim",
    "landscape services Orange County",
    "commercial landscaping Southern California",
    "landscape design Anaheim",
    "tree care Anaheim",
    "irrigation services",
    "hardscaping Orange County",
    "drought tolerant landscaping",
    "sod installation Anaheim",
    "outdoor lighting Orange County",
    "brush clearance Anaheim",
    "Buccola Landscape",
    "landscaper Anaheim CA",
    "landscape contractor Orange County",
  ],
  authors: [{ name: "Buccola Landscape Services" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Buccola Landscape Services | Professional Landscaping in Anaheim, CA",
    description:
      "Expert landscaping services for residential & commercial properties. Design, maintenance, tree care, irrigation, hardscaping & more. Free estimates!",
    url: "https://www.buccolalandscape.com",
    siteName: "Buccola Landscape Services",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buccola Landscape Services | Professional Landscaping",
    description:
      "Expert landscaping services in Anaheim, CA. Design, maintenance, tree care & more. Call (714) 630-4868.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.buccolalandscape.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Buccola Landscape Services",
              image: "https://www.buccolalandscape.com/images/hero.jpg",
              "@id": "https://www.buccolalandscape.com",
              url: "https://www.buccolalandscape.com",
              telephone: "+1-714-630-4868",
              address: {
                "@type": "PostalAddress",
                streetAddress: "2885 E La Cresta Ave",
                addressLocality: "Anaheim",
                addressRegion: "CA",
                postalCode: "92806",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 33.8366,
                longitude: -117.8877,
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                ],
                opens: "07:00",
                closes: "17:00",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "3.7",
                reviewCount: "11",
              },
              priceRange: "$$",
              areaServed: [
                { "@type": "City", name: "Anaheim" },
                { "@type": "City", name: "Orange" },
                { "@type": "City", name: "Santa Ana" },
                { "@type": "City", name: "Fullerton" },
                { "@type": "City", name: "Garden Grove" },
                { "@type": "City", name: "Irvine" },
                { "@type": "AdministrativeArea", name: "Orange County" },
              ],
              serviceType: [
                "Landscape Design",
                "Landscape Maintenance",
                "Tree Care",
                "Irrigation",
                "Hardscaping",
                "Commercial Landscaping",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
