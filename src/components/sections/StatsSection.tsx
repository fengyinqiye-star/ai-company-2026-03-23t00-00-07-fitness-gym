"use client";

import CountUp from "@/components/ui/CountUp";
import FadeInUp from "@/components/animations/FadeInUp";
import { Stat } from "@/types";

const stats: Stat[] = [
  { label: "会員数", value: 500, suffix: "名+" },
  { label: "トレーナー数", value: 9, suffix: "名" },
  { label: "体験満足度", value: 98, suffix: "%" },
  { label: "リピート率", value: 95, suffix: "%" },
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-background-secondary">
      <div className="container-narrow px-4 md:px-8">
        <FadeInUp>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-heading text-3xl md:text-5xl font-bold text-gold mb-2">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-text-secondary text-sm tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
