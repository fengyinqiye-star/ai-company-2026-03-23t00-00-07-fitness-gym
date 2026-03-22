import { FAQItem } from "@/types";
import Accordion from "@/components/ui/Accordion";

interface FAQCategoryProps {
  category: string;
  items: FAQItem[];
}

export default function FAQCategory({ category, items }: FAQCategoryProps) {
  const accordionItems = items.map((item) => ({
    id: item.id,
    title: item.question,
    content: item.answer,
  }));

  return (
    <div className="mb-12">
      <h3 className="font-heading text-lg font-bold text-gold mb-4 tracking-wider">
        {category}
      </h3>
      <Accordion items={accordionItems} />
    </div>
  );
}
