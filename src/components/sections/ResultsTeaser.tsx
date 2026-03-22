"use client";

import { beforeAfterCases } from "@/data/results";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import FadeInUp from "@/components/animations/FadeInUp";
import StaggerChildren, {
  StaggerItem,
} from "@/components/animations/StaggerChildren";

export default function ResultsTeaser() {
  const teaserCases = beforeAfterCases.slice(0, 3);

  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        <SectionHeading title="RESULTS" subtitle="確かな結果が、ここにある" />
        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {teaserCases.map((c) => (
            <StaggerItem key={c.id}>
              <Card className="p-6">
                <div className="flex gap-3 mb-4">
                  <div className="flex-1 aspect-[2/3] bg-background-secondary rounded flex items-center justify-center">
                    <span className="text-text-secondary text-xs">BEFORE</span>
                  </div>
                  <div className="flex-1 aspect-[2/3] bg-background-secondary rounded flex items-center justify-center">
                    <span className="text-text-secondary text-xs">AFTER</span>
                  </div>
                </div>
                <p className="text-gold font-heading font-bold text-sm mb-1">
                  {c.nickname} / {c.age}{c.gender}
                </p>
                <p className="text-text-secondary text-sm mb-2">
                  {c.program} / {c.duration}
                </p>
                <div className="flex gap-4 text-sm">
                  <span className="text-text-secondary">
                    体重: {c.metrics.weightBefore} → <span className="text-gold">{c.metrics.weightAfter}</span>
                  </span>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerChildren>
        <FadeInUp className="text-center">
          <Button href="/results" variant="secondary">
            全ての実績を見る
          </Button>
        </FadeInUp>
      </div>
    </section>
  );
}
