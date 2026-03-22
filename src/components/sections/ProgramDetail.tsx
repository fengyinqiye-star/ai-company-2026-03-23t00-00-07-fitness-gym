"use client";

import { Program } from "@/types";
import Button from "@/components/ui/Button";
import FadeInUp from "@/components/animations/FadeInUp";

interface ProgramDetailProps {
  program: Program;
  index: number;
}

export default function ProgramDetail({ program, index }: ProgramDetailProps) {
  const isReversed = index % 2 !== 0;

  return (
    <div className="py-16 md:py-24 border-b border-white/5 last:border-b-0">
      <div
        className={`max-w-6xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center ${
          isReversed ? "md:direction-rtl" : ""
        }`}
      >
        <FadeInUp className={isReversed ? "md:order-2" : ""}>
          <div className="aspect-video bg-background-card rounded-lg flex items-center justify-center">
            <span className="text-text-secondary text-sm font-heading">
              {program.name}
            </span>
          </div>
        </FadeInUp>

        <FadeInUp
          delay={0.2}
          className={isReversed ? "md:order-1" : ""}
        >
          <div>
            <span className="text-gold text-sm font-heading tracking-wider uppercase">
              {program.slug.toUpperCase()} PROGRAM
            </span>
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-text-primary mt-2 mb-3">
              {program.name}
            </h3>
            <p className="text-gold font-heading text-lg mb-4">
              {program.tagline}
            </p>
            <p className="text-text-secondary leading-relaxed mb-6">
              {program.description}
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-text-primary font-bold text-sm mb-2">
                  対象者
                </h4>
                <p className="text-text-secondary text-sm">
                  {program.targetAudience}
                </p>
              </div>
              <div>
                <h4 className="text-text-primary font-bold text-sm mb-2">
                  トレーニング内容
                </h4>
                <ul className="space-y-1">
                  {program.trainingContent.map((item, i) => (
                    <li
                      key={i}
                      className="text-text-secondary text-sm flex items-start gap-2"
                    >
                      <span className="text-gold mt-1 flex-shrink-0">-</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-6 text-sm">
                <div>
                  <span className="text-text-secondary">推奨頻度: </span>
                  <span className="text-text-primary">
                    {program.recommendedFrequency}
                  </span>
                </div>
                <div>
                  <span className="text-text-secondary">1回: </span>
                  <span className="text-text-primary">{program.duration}</span>
                </div>
              </div>
            </div>

            <p className="text-gold text-sm font-bold mb-6">
              {program.expectedResults}
            </p>

            <Button href="/trial" size="md">
              このプログラムを体験する
            </Button>
          </div>
        </FadeInUp>
      </div>
    </div>
  );
}
