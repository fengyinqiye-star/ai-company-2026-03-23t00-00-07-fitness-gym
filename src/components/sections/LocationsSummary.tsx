"use client";

import { locations } from "@/data/locations";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import StaggerChildren, {
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import FadeInUp from "@/components/animations/FadeInUp";

export default function LocationsSummary() {
  return (
    <section className="section-padding bg-background-secondary">
      <div className="container-narrow">
        <SectionHeading title="LOCATIONS" subtitle="都内3店舗、すべて駅近" />
        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {locations.map((loc) => (
            <StaggerItem key={loc.id}>
              <div className="text-center p-8 border border-white/5 rounded-lg hover:border-gold/30 transition-colors">
                <div className="w-full aspect-video bg-background-card rounded mb-4 flex items-center justify-center">
                  <span className="text-text-secondary text-xs font-heading">
                    {loc.name.replace("IRON GATE FITNESS ", "")}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-text-primary mb-2">
                  {loc.name.replace("IRON GATE FITNESS ", "")}
                </h3>
                <p className="text-text-secondary text-sm mb-1">{loc.access}</p>
                <p className="text-gold text-sm">{loc.hours}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
        <FadeInUp className="text-center">
          <Button href="/locations" variant="secondary">
            店舗詳細を見る
          </Button>
        </FadeInUp>
      </div>
    </section>
  );
}
