import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";
import { RfqBasketProvider } from "@/context/RfqBasketContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import RfqBasketDrawer from "@/components/enquiry/RfqBasketDrawer";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#0C1928",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | Certified Road & Railway Safety Equipment India`,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Road safety products manufacturers in India",
    "Solar road studs suppliers in India",
    "Metal beam crash barrier supplier",
    "W beam crash barrier supplier Hyderabad",
    "Thrie beam crash barrier manufacturer",
    "Solar blinker supplier Chennai",
    "High mast light supplier Bangalore",
    "Railway safety products suppliers",
    "Median markers supplier India",
    "MoRTH Section 811 crash barriers",
    "IRC SP 84 road safety equipment",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    title: `${SITE_CONFIG.name} | Certified Road & Railway Safety Systems`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/images/indkare-og-banner.webp",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} - All India Infrastructure Safety Solutions`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    images: ["/images/indkare-og-banner.webp"],
  },
  icons: {
    icon: "/images/logo.svg",
    apple: "/images/logo.svg",
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Organization JSON-LD Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/images/logo.svg`,
    description: SITE_CONFIG.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.contact.address.line1,
      addressLocality: SITE_CONFIG.contact.address.city,
      addressRegion: SITE_CONFIG.contact.address.state,
      postalCode: SITE_CONFIG.contact.address.pincode,
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.contact.primaryPhoneRaw,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Telugu", "Tamil"],
    },
    sameAs: [],
  };

  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-industrial-bg text-industrial-text selection:bg-yellow-brand selection:text-navy-950">
        <RfqBasketProvider>
          <Header />
          <main className="flex-1 pb-16 sm:pb-0">{children}</main>
          <Footer />
          <FloatingContact />
          <RfqBasketDrawer />
        </RfqBasketProvider>
      </body>
    </html>
  );
}
