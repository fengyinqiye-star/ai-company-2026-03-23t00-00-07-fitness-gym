import type { Metadata } from "next";
import { faqItems } from "@/data/faq";
import SectionHeading from "@/components/ui/SectionHeading";
import FAQCategory from "@/components/sections/FAQCategory";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "よくある質問",
  description:
    "入会・トレーニング・料金・施設についてのよくある質問にお答えします。",
};

export default function FAQPage() {
  // Group by category
  const categories = faqItems.reduce<Record<string, typeof faqItems>>(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {}
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="section-padding">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            title="FAQ"
            subtitle="よくある質問"
          />
          {Object.entries(categories).map(([category, items]) => (
            <FAQCategory key={category} category={category} items={items} />
          ))}
        </div>
      </section>
      <CTABanner
        title="まだ疑問がありますか?"
        subtitle="体験トレーニングで、何でもご質問ください"
      />
    </div>
  );
}
