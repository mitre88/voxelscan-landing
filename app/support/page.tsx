import type { Metadata } from "next";
import { SupportContent } from "@/components/SupportContent";

export const metadata: Metadata = {
  title: "Soporte — AI Scan 3D",
  description:
    "Ayuda con captura LiDAR, medidas aproximadas CAD, exportación STL en milímetros y escaneos guardados en AI Scan 3D.",
};

export default function SupportPage() {
  return <SupportContent />;
}
