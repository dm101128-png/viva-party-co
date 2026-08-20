import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import { business } from "./site-config";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://vivapartyco.com"),
  title: { default: "Viva Party Co. | Frozen Drink Machine Rentals DFW", template: "%s | Viva Party Co." },
  description: "Make your next party a Viva Party with frozen drink and margarita machine rentals across Dallas–Fort Worth.",
  openGraph: { title: "Make Your Next Party a Viva Party", description: "Frozen drink machine rentals across DFW. Easy delivery, simple setup, unforgettable drinks.", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Viva Party Co. frozen drink machine rentals across DFW" }] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  icons: { icon: "/favicon.svg" },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "PartyEquipmentRental",
  name: business.name,
  telephone: business.phoneDisplay,
  areaServed: business.serviceArea,
  url: "https://vivapartyco.com",
  description: "Frozen drink and margarita machine rentals for celebrations across DFW.",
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
