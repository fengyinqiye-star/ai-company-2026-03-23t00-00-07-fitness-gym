import type { Metadata } from "next";
import { programs } from "@/data/programs";
import ProgramDetail from "@/components/sections/ProgramDetail";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "プログラム紹介",
  description:
    "ダイエット・筋肉増量・姿勢改善・ボクシングの4コース。あなたの目標に最適なプログラムを。",
};

export default function ProgramsPage() {
  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeading
            title="PROGRAMS"
            subtitle="あなたの目標に最適なプログラム"
          />
        </div>
      </section>
      {programs.map((program, index) => (
        <ProgramDetail key={program.id} program={program} index={index} />
      ))}
      <CTABanner
        title="あなたに合うプログラムは?"
        subtitle="まずは体験トレーニングで最適なプログラムをご提案します"
      />
    </div>
  );
}
