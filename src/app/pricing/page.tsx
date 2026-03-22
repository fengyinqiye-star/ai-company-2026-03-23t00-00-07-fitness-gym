import type { Metadata } from "next";
import { pricingPlans } from "@/data/pricing";
import SectionHeading from "@/components/ui/SectionHeading";
import PricingCard from "@/components/sections/PricingCard";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "料金プラン",
  description:
    "月額プラン・回数券・体験コースの料金一覧。あなたに合ったプランをお選びください。",
};

export default function PricingPage() {
  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="container-narrow">
          <SectionHeading
            title="PRICING"
            subtitle="あなたに合ったプランを"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>

          <div className="mt-12 p-6 bg-background-card rounded-lg border border-white/5">
            <h3 className="font-heading text-lg font-bold text-text-primary mb-4">
              ご注意事項
            </h3>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>- 上記料金は全て税抜価格です。</li>
              <li>- 入会金: 33,000円（税込）※体験当日入会で50%OFF</li>
              <li>- 月額プランの最低契約期間は2ヶ月です。</li>
              <li>- 回数券の有効期限は購入日から3ヶ月です。</li>
              <li>- 全プラン、全店舗にてご利用いただけます。</li>
            </ul>
          </div>
        </div>
      </section>
      <CTABanner
        title="まずは体験から"
        subtitle="5,000円で90分の体験プログラムをお試しいただけます"
      />
    </div>
  );
}
