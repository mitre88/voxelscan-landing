import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import { ThemeProvider } from "@/lib/ThemeContext";
import { APP_INFO } from "@/lib/appInfo";

const bricolage = localFont({
  src: "./fonts/bricolage-grotesque.woff2",
  weight: "200 800",
  variable: "--font-display",
  display: "swap",
});

const figtree = localFont({
  src: "./fonts/figtree.woff2",
  weight: "300 900",
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  weight: "100 800",
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(APP_INFO.siteUrl),
  title: "AI Scan 3D: Escáner LiDAR 3D para iPhone y iPad",
  description:
    "Escanea objetos y habitaciones con LiDAR en iPhone o iPad. Prueba el visor 3D y aprende a capturar, revisar medidas y elegir el formato de exportación.",
  keywords: [
    "AI Scan 3D",
    "VoxelScan",
    "escáner 3D iPhone",
    "LiDAR scanner iPhone",
    "STL en milímetros",
    "USDZ export",
    "OBJ export",
    "PLY export",
    "CAD JSON",
    "AR Quick Look",
    "iPad Pro LiDAR",
    "iPhone Duo",
  ],
  authors: [{ name: "NEXTECH.IA" }],
  creator: "Alejandro Hernandez Mitre",
  publisher: "NEXTECH.IA",
  openGraph: {
    title: "AI Scan 3D: Escáner LiDAR 3D para iPhone y iPad",
    description:
      "Escanea objetos y habitaciones con LiDAR en iPhone o iPad. Prueba el visor 3D y aprende a capturar, revisar medidas y elegir el formato de exportación.",
    url: APP_INFO.siteUrl,
    siteName: "AI Scan 3D",
    images: [
      {
        url: "/og-image.png?v=guide",
        width: 1200,
        height: 630,
        alt: "AI Scan 3D muestra un florero en color y en vista de malla",
      },
    ],
    locale: "es_MX",
    alternateLocale: ["en_US", "fr_FR"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Scan 3D: Escáner LiDAR 3D para iPhone y iPad",
    description:
      "Escanea objetos y habitaciones con LiDAR en iPhone o iPad. Prueba el visor 3D y aprende a capturar, revisar medidas y elegir el formato de exportación.",
    images: ["/og-image.png?v=guide"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: APP_INFO.siteUrl,
  },
  other: {
    "apple-itunes-app": `app-id=${APP_INFO.appStoreId}`,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: APP_INFO.name,
  alternateName: APP_INFO.formerName,
  description:
    "On-device LiDAR 3D scanner for iPhone and iPad. Inspect approximate measurements and export STL, USDZ, OBJ, PLY or CAD JSON references.",
  operatingSystem: APP_INFO.minOs,
  applicationCategory: "ProductivityApplication",
  isAccessibleForFree: false,
  inLanguage: ["en", "es", "fr", "pt-BR", "ja", "zh-Hans"],
  downloadUrl: APP_INFO.appStoreUrl,
  author: {
    "@type": "Organization",
    name: "NEXTECH.IA",
  },
};

const initPreferencesScript = `(function(){try{
var t=localStorage.getItem('aiscan3d-theme');
if(!t){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}
document.documentElement.dataset.theme=t;
var l=localStorage.getItem('aiscan3d-lang');
if(!l){var b=(navigator.language||'es').toLowerCase().split('-')[0];l=(b==='en'||b==='fr'||b==='es')?b:'es';}
document.documentElement.lang=l;
document.documentElement.dataset.lang=l;
}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${bricolage.variable} ${figtree.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script dangerouslySetInnerHTML={{ __html: initPreferencesScript }} />
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
