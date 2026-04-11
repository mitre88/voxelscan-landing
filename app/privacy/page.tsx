import type { Metadata } from "next";
import { PrivacyContent } from "@/components/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy — VoxelScan",
  description: "VoxelScan Privacy Policy. Learn how we handle your data.",
};

export default function PrivacyPolicy() {
  return <PrivacyContent />;
}
