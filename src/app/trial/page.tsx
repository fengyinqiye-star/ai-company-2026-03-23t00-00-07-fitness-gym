import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import TrialForm from "@/components/forms/TrialForm";

export const metadata: Metadata = {
  title: "体験申込",
  description: "無料体験トレーニングのお申込みはこちら。",
};

export default function TrialPage() {
  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="max-w-2xl mx-auto">
          <SectionHeading
            title="TRIAL"
            subtitle="体験トレーニングのお申し込み"
          />
          <div className="bg-background-secondary rounded-lg p-6 md:p-10 border border-white/5">
            <TrialForm />
          </div>
        </div>
      </section>
    </div>
  );
}
