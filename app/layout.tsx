import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import { business } from "./site-config";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  robots: { index: false, follow: false, noarchive: true },
  metadataBase: new URL("https://vivapartyco.com"),
  title: { default: "Viva Party Co. | Party Packages & Rentals DFW", template: "%s | Viva Party Co." },
  description: "Explore tables, chairs, frozen drink machine rentals and custom party packages with Viva Party Co. in Dallas–Fort Worth.",
  openGraph: { title: "Make Your Next Party a Viva Party", description: "Tables, chairs, frozen drinks and custom party packages across Dallas–Fort Worth.", type: "website", images: [{ url: "/viva-logo.png", width: 1254, height: 1254, alt: "Viva Party Co. party rentals across DFW" }] },
  twitter: { card: "summary_large_image", images: ["/viva-logo.png"] },
  icons: { icon: "/viva-logo.png", apple: "/viva-logo.png" },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "PartyEquipmentRental",
  name: business.name,
  telephone: business.phoneDisplay,
  areaServed: business.serviceArea,
  url: "https://vivapartyco.com",
  description: "Party equipment rentals including tables, chairs and frozen drink machines for celebrations across DFW.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={geist.variable}>
        {children}
        <Script id="local-business-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      </body>
    </html>
  );
}
