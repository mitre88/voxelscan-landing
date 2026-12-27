import type { Metadata } from "next";
import { PrivacyContent } from "@/components/PrivacyContent";

export const metadata: Metadata = {
  title: "Política de privacidad — AI Scan 3D",
  description:
    "Cómo AI Scan 3D protege tus escaneos 3D procesándolos y guardándolos localmente en tu iPhone o iPad.",
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
