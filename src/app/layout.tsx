import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import CartDrawer from "@/components/CartDrawer";
import MetaPixel from "@/components/MetaPixel";
import { CONTACT_INFO, PRODUCT, SOCIAL_LINKS } from "@/data/product";

const SITE_URL = "https://www.citruswoodofficial.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Citrus Wood — Fresh 10kg Sargodha Kinnow Crates | Order Online Pakistan",
    template: "%s | Citrus Wood Pakistan",
  },
  description:
    "Order export-grade, hand-picked 10kg Sargodha Kinnow crates direct from Citrus Wood orchards. 1 Crate Rs 4,200 or 2 Crates Rs 8,000 (Save Rs 400) with fast doorstep delivery across Pakistan.",
  keywords: [
    "Citrus Wood",
    "Citrus Wood Official",
    "Sargodha Kinnow",
    "10kg Kinnow Crate",
    "Buy Kinnow Online Pakistan",
    "Fresh Sargodha Oranges",
    "Export Quality Kinnow Pakistan",
    "Kinnow Gift Box Lahore Karachi Islamabad",
    "Organic Sargodha Kinnow Delivery",
  ],
  authors: [{ name: "Citrus Wood Orchards" }],
  creator: "Citrus Wood",
  publisher: "Citrus Wood PK",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE_URL,
    siteName: "Citrus Wood",
    title: "Citrus Wood — Premium 10kg Sargodha Kinnow Crates",
    description:
      "Hand-picked, washed & polished 48/54 grade Sargodha Kinnows packed exclusively in 10kg crates. Rs 4,200 per crate or 2 crates for Rs 8,000 across Pakistan.",
    images: [
      {
        url: "/images/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "Citrus Wood 10kg Sargodha Kinnow Crates",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Citrus Wood — Fresh 10kg Sargodha Kinnow Crates",
    description:
      "Exclusively 10kg Sargodha Kinnow Crates. Rs 4,200 single crate | Rs 8,000 for 2 crates. Fast delivery across Pakistan.",
    images: ["/images/hero-bg.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "tHkaiSZC1rbtzW9cHd2odP3iBIxOoL7SMOMVOOKqkiM",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Citrus Wood",
      url: SITE_URL,
      logo: `${SITE_URL}/images/product-box-1.jpg`,
      email: CONTACT_INFO.email,
      telephone: "+923046113923",
      sameAs: [
        SOCIAL_LINKS.facebookPage,
        SOCIAL_LINKS.facebookProfile,
        SOCIAL_LINKS.instagram,
        SOCIAL_LINKS.tiktok,
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sargodha",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
    },
    {
      "@type": "Product",
      "@id": `${SITE_URL}/product/${PRODUCT.slug}#product`,
      name: PRODUCT.name,
      description: PRODUCT.description,
      image: [
        `${SITE_URL}/images/product-box-1.jpg`,
        `${SITE_URL}/images/product-box-2.jpg`,
        `${SITE_URL}/images/product-box-3.jpg`,
      ],
      brand: {
        "@type": "Brand",
        name: "Citrus Wood",
      },
      sku: "CW-KINNOW-10KG",
      weight: {
        "@type": "QuantitativeValue",
        value: 10,
        unitCode: "KGM",
      },
      offers: {
        "@type": "Offer",
        url: `${SITE_URL}/product/${PRODUCT.slug}`,
        priceCurrency: "PKR",
        price: PRODUCT.singleCratePrice,
        availability: "https://schema.org/InStock",
        seller: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: String(PRODUCT.reviewCount),
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;0,900;1,500;1,600;1,700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#f8f3e8] text-[#183b2b] antialiased">
        <MetaPixel />
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppWidget />
        </CartProvider>
      </body>
    </html>
  );
}
