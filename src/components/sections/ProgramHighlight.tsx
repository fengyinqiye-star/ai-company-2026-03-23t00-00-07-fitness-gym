"use client";

import Link from "next/link";
import { programs } from "@/data/programs";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import StaggerChildren, {
  StaggerItem,
} from "@/components/animations/StaggerChildren";

export default function ProgramHighlight() {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        <SectionHeading title="PROGRAMS" subtitle="あなたの目標に最適なプログラム" />
        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program) => (
            <StaggerItem key={program.id}>
              <Link href="/programs">
                <Card className="p-6 h-full group cursor-pointer">
                  <div className="w-full aspect-video bg-background-secondary rounded mb-4 flex items-center justify-center overflow-hidden">
                    <span className="text-text-secondary text-xs font-heading tracking-wider">
                      {program.name}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-text-primary mb-2 group-hover:text-gold transition-colors">
                    {program.name}
                  </h3>
                  <p className="text-gold text-sm mb-2">{program.tagline}</p>
                  <p className="text-text-secondary text-sm line-clamp-2">
                    {program.description}
                  </p>
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
