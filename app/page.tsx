import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent">
      <Header />
      <HeroSection />
      <FeaturesSection />
    </div>
  );
}