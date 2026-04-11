import type { Metadata } from "next";
import { SupportContent } from "@/components/SupportContent";

export const metadata: Metadata = {
  title: "Support — VoxelScan",
  description: "Get help with VoxelScan. Contact support, FAQs, and troubleshooting.",
};

export default function Support() {
  return <SupportContent />;
}
