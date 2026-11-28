import type { Metadata, Viewport } from "next";
import { EB_Garamond, DM_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";
import "./globals.css";

const garamond = EB_Garamond({ subsets: ["latin"], variable: "--font-garamond", display: "swap" });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "swap" });

export const viewport: Viewport = { themeColor: "#789575", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Vrindavan`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: {
    title: SITE.name, description: SITE.description, type: "website", url: "/", siteName: SITE.name,
    images: [{ url: "/images/og-preview.svg", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: { card: "summary_large_image", title: SITE.name, description: SITE.description, images: ["/images/og-preview.svg"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}/images/og-preview.svg`,
  telephone: SITE.phone,
  email: SITE.email,
  servesCuisine: ["Coffee", "Bakery", "Cafe"],
  openingHours: "Mo-Su 07:00-21:00",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Radha Rani Palace, Parikrama Marg, near Krishna Balram Tree",
    addressLocality: "Vrindavan", postalCode: "281121", addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 27.5806, longitude: 77.7006 }, // TODO: replace with exact coordinates
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${garamond.variable} ${dm.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@300..700&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="font-body">
        {children}
        <Footer />
      </body>
    </html>
  );
}
