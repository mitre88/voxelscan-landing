import "./product.css";
import { Projects, Troubleshooting } from "@/components/FieldGuide";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { BenefitsBentoSection } from "@/components/BenefitsBentoSection";
import { HowToUseSection } from "@/components/HowToUseSection";
import { ExportWorkflowsSection } from "@/components/ExportWorkflowsSection";
import { CompatibilitySection } from "@/components/CompatibilitySection";
import { FaqSection } from "@/components/FaqSection";
import { DownloadSection } from "@/components/DownloadSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-md-bg text-md-on-surface flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <Projects />
        <BenefitsBentoSection />
        <HowToUseSection />
        <Troubleshooting />
        <ExportWorkflowsSection />
        <CompatibilitySection />
        <FaqSection />
        <DownloadSection />
      </main>
      <Footer />
    </div>
  );
}
