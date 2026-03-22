import type { Metadata } from "next";
import { trainers } from "@/data/trainers";
import { locations } from "@/data/locations";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABanner from "@/components/sections/CTABanner";
import TrainersClient from "./TrainersClient";

export const metadata: Metadata = {
  title: "トレーナー紹介",
  description:
    "有資格トレーナーが完全マンツーマンで指導。各トレーナーの経歴と得意分野をご紹介。",
};

export default function TrainersPage() {
  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeading
            title="TRAINERS"
            subtitle="あなたの目標を、共に超える"
          />
          <TrainersClient />
        </div>
      </section>
      <CTABanner
        title="あなたに合うトレーナーを見つけよう"
        subtitle="体験トレーニングで、トレーナーとの相性をお確かめください"
      />
    </div>
  );
}
