"use client";

import { BeforeAfterCase } from "@/types";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import Card from "@/components/ui/Card";

interface ResultCardProps {
  result: BeforeAfterCase;
}

export default function ResultCard({ result }: ResultCardProps) {
  return (
    <Card className="overflow-hidden" hover={false}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        {/* Slider */}
        <div className="p-4">
          <BeforeAfterSlider
            beforeImage={result.beforeImage}
            afterImage={result.afterImage}
            alt={`${result.nickname}のビフォーアフター`}
          />
        </div>

        {/* Details */}
        <div className="p-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-gold font-heading font-bold text-lg">
              {result.nickname}
            </span>
            <span className="text-text-secondary text-sm">
              {result.age} {result.gender}
            </span>
          </div>

          <div className="flex gap-4 mb-4 text-sm">
            <span className="text-text-secondary">
              コース: <span className="text-text-primary">{result.program}</span>
            </span>
            <span className="text-text-secondary">
              期間: <span className="text-text-primary">{result.duration}</span>
            </span>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-background rounded-lg">
            {result.metrics.weightBefore && (
              <div>
                <p className="text-text-secondary text-xs mb-1">体重</p>
                <p className="text-text-primary text-sm">
                  {result.metrics.weightBefore}{" "}
                  <span className="text-gold">→ {result.metrics.weightAfter}</span>
                </p>
              </div>
            )}
            {result.metrics.bodyFatBefore && (
              <div>
                <p className="text-text-secondary text-xs mb-1">体脂肪率</p>
                <p className="text-text-primary text-sm">
                  {result.metrics.bodyFatBefore}{" "}
                  <span className="text-gold">→ {result.metrics.bodyFatAfter}</span>
                </p>
              </div>
            )}
          </div>

          <p className="text-text-secondary text-sm leading-relaxed italic">
            &ldquo;{result.comment}&rdquo;
          </p>
        </div>
      </div>
    </Card>
  );
}
