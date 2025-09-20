import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import DonorsSection from "@/components/DonorsSection";
import SolutionsSection from "@/components/SolutionsSection";
import PlatformSection from "@/components/PlatformSection";
import InsightsSection from "@/components/InsightsSection";
import GrassrootsSection from "@/components/GrassrootsSection";
import Footer from "@/components/Footer";

export default function Homepage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <DonorsSection />
        <SolutionsSection />
        <PlatformSection />
        <InsightsSection />
        <GrassrootsSection />
      </main>
      <Footer />
    </div>
  );
}