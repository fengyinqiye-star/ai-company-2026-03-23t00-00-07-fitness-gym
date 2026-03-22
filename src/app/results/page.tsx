import type { Metadata } from "next";
import { beforeAfterCases } from "@/data/results";
import SectionHeading from "@/components/ui/SectionHeading";
import ResultCard from "@/components/sections/ResultCard";
import CTABanner from "@/components/sections/CTABanner";
import FadeInUp from "@/components/animations/FadeInUp";

export const metadata: Metadata = {
  title: "お客様の声・実績",
  description:
    "実際の会員様のビフォーアフターと体験談をご紹介。",
};

export default function ResultsPage() {
  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeading
            title="RESULTS"
            subtitle="確かな結果が、ここにある"
          />
          <div className="space-y-8">
            {beforeAfterCases.map((result) => (
              <FadeInUp key={result.id}>
                <ResultCard result={result} />
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>
      <CTABanner
        title="次はあなたの番です"
        subtitle="まずは体験トレーニングから、変化の第一歩を"
      />
    </div>
  );
}
