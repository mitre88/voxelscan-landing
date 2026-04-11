import { LanguageProvider } from "@/lib/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { ScanModesSection } from "@/components/ScanModesSection";
import { ExportFormatsSection } from "@/components/ExportFormatsSection";
import { VoxyMascotSection } from "@/components/VoxyMascotSection";
import { CompatibilitySection } from "@/components/CompatibilitySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { DownloadSection } from "@/components/DownloadSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <LanguageProvider>
      <main className="min-h-screen bg-[#0A0A0F] text-white overflow-x-hidden">
        <Navbar />
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <ScanModesSection />
        <ExportFormatsSection />
        <VoxyMascotSection />
        <CompatibilitySection />
        <TestimonialsSection />
        <DownloadSection />
        <Footer />
      </main>
    </LanguageProvider>
  );
}
