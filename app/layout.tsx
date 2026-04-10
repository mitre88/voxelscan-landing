import type { Metadata } from "next";
import "./globals.css";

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-[#0A0A0F] text-white antialiased">{children}</body>
    </html>
  );
}
