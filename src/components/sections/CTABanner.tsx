"use client";

import Button from "@/components/ui/Button";
import FadeInUp from "@/components/animations/FadeInUp";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
}

export default function CTABanner({
  title = "今日が、変わる日。",
  subtitle = "まずは体験トレーニングから始めてみませんか?",
}: CTABannerProps) {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gold-gradient opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
      <div className="relative z-10 text-center px-4">
        <FadeInUp>
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-text-primary mb-4 tracking-heading">
            {title}
          </h2>
          <p className="text-text-secondary text-base md:text-lg mb-8 max-w-lg mx-auto">
            {subtitle}
          </p>
          <Button href="/trial" size="lg">
            無料体験に申し込む
          </Button>
        </FadeInUp>
      </div>
    </section>
  );
}
