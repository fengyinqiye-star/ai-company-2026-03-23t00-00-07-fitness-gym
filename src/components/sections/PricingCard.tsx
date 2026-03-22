import { PricingPlan } from "@/types";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface PricingCardProps {
  plan: PricingPlan;
}

export default function PricingCard({ plan }: PricingCardProps) {
  return (
    <div
      className={`relative rounded-lg p-8 flex flex-col h-full ${
        plan.recommended
          ? "border-2 border-gold bg-background-card"
          : "border border-white/10 bg-background-card"
      }`}
    >
      {plan.recommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge>RECOMMENDED</Badge>
        </div>
      )}

      <div className="text-center mb-6">
        <h3 className="font-heading text-xl font-bold text-text-primary mb-2">
          {plan.name}
        </h3>
        <p className="text-text-secondary text-sm mb-4">
          {plan.targetAudience}
        </p>
        <div className="font-heading text-3xl md:text-4xl font-bold text-gold">
          {plan.priceLabel}
        </div>
        <p className="text-text-secondary text-xs mt-1">(税抜)</p>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
            <svg
              className="w-4 h-4 text-gold mt-0.5 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      {plan.note && (
        <p className="text-text-secondary text-xs mb-4 text-center">
          ※ {plan.note}
        </p>
      )}

      <Button
        href="/trial"
        variant={plan.recommended ? "primary" : "secondary"}
        className="w-full"
      >
        {plan.type === "trial" ? "体験を申し込む" : "まずは体験から"}
      </Button>
    </div>
  );
}
