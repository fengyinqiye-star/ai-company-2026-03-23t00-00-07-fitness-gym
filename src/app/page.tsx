import HeroSection from "@/components/sections/HeroSection";
import ProgramHighlight from "@/components/sections/ProgramHighlight";
import StatsSection from "@/components/sections/StatsSection";
import ResultsTeaser from "@/components/sections/ResultsTeaser";
import LocationsSummary from "@/components/sections/LocationsSummary";
import CTABanner from "@/components/sections/CTABanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProgramHighlight />
      <StatsSection />
      <ResultsTeaser />
      <LocationsSummary />
      <CTABanner />
    </>
  );
}
