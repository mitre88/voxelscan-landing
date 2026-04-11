import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://voxelscan.app"),
  title: "VoxelScan — Professional 3D LiDAR Scanner for iPhone",
  description:
    "Turn your iPhone into a professional 3D scanner. Capture objects and rooms with LiDAR, export to USDZ, OBJ, STL, PLY. Compete with dedicated hardware — free.",
  keywords: [
    "LiDAR scanner",
    "3D scanner iPhone",
    "3D scanning app",
    "USDZ export",
    "OBJ export",
    "STL 3D printing",
    "ARKit scanner",
    "room scanner",
    "3D model app",
    "iOS LiDAR",
    "iPhone Pro scanner",
    "scanner 3D",
    "escáner 3D",
  ],
  authors: [{ name: "Nextechia" }],
  creator: "Nextechia",
  publisher: "Nextechia",
  openGraph: {
    title: "VoxelScan — Professional 3D LiDAR Scanner for iPhone",
    description:
      "Turn your iPhone into a professional 3D scanner. Capture objects and rooms with LiDAR, export to USDZ, OBJ, STL, PLY.",
    url: "https://voxelscan.app",
    siteName: "VoxelScan",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "VoxelScan — Professional 3D LiDAR Scanner for iPhone",
      },
    ],
    locale: "en_US",
    alternateLocale: ["fr_FR", "es_ES"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VoxelScan — Professional 3D LiDAR Scanner for iPhone",
    description:
      "Turn your iPhone into a professional 3D scanner. Capture objects and rooms with LiDAR, export to USDZ, OBJ, STL, PLY.",
    images: ["/og-image.png"],
  },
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
  alternates: {
    canonical: "https://voxelscan.app",
  },
  other: {
    "apple-itunes-app": "app-id=0000000000",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "VoxelScan",
  description:
    "Professional 3D LiDAR Scanner for iPhone. Capture objects and rooms, export to USDZ, OBJ, STL, PLY.",
  operatingSystem: "iOS 16.0+",
  applicationCategory: "UtilitiesApplication",
  inLanguage: ["en", "fr", "es"],
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "847",
  },
  author: {
    "@type": "Organization",
    name: "Nextechia",
  },
};

// Inline script that runs BEFORE React hydrates. Sets <html lang> from localStorage
// or browser preference so screen readers and CSS see the correct language immediately.
const noFlashScript = `(function(){try{var s=localStorage.getItem('voxelscan-lang');if(!s){var b=(navigator.language||'en').toLowerCase().split('-')[0];if(b==='fr'||b==='es')s=b;else s='en';}if(['en','fr','es'].indexOf(s)!==-1){document.documentElement.lang=s;document.documentElement.setAttribute('data-lang',s);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body className="bg-[#0A0A0F] text-white antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
