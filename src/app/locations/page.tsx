import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABanner from "@/components/sections/CTABanner";
import LocationsClient from "./LocationsClient";

export const metadata: Metadata = {
  title: "店舗案内",
  description:
    "六本木・渋谷・銀座の3店舗。24時間営業・完全個室の設備をご覧ください。",
};

export default function LocationsPage() {
  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeading
            title="LOCATIONS"
            subtitle="都内3店舗、すべて駅近・24時間営業"
          />
          <LocationsClient />
        </div>
      </section>
      <CTABanner />
    </div>
  );
}
