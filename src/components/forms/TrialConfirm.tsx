"use client";

import { TrialFormSchemaType } from "@/lib/validation";
import { locations } from "@/data/locations";
import { programs } from "@/data/programs";
import Button from "@/components/ui/Button";

interface TrialConfirmProps {
  data: TrialFormSchemaType;
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export default function TrialConfirm({
  data,
  onBack,
  onSubmit,
  isSubmitting,
}: TrialConfirmProps) {
  const location = locations.find((l) => l.id === data.locationId);
  const interestedProgramNames =
    data.interestedPrograms
      ?.map((id) => programs.find((p) => p.id === id)?.name)
      .filter(Boolean)
      .join(", ") || "未選択";

  const fields = [
    { label: "お名前", value: `${data.lastName} ${data.firstName}` },
    { label: "フリガナ", value: `${data.lastNameKana} ${data.firstNameKana}` },
    { label: "メールアドレス", value: data.email },
    { label: "電話番号", value: data.phone },
    { label: "希望店舗", value: location?.name || data.locationId },
    { label: "第1希望日時", value: data.preferredDate1 },
    { label: "第2希望日時", value: data.preferredDate2 || "未入力" },
    { label: "興味のあるプログラム", value: interestedProgramNames },
    { label: "目標・相談内容", value: data.goals || "未入力" },
  ];

  return (
    <div>
      <h3 className="font-heading text-xl font-bold text-text-primary mb-6">
        入力内容の確認
      </h3>
      <div className="space-y-4 mb-8">
        {fields.map(({ label, value }) => (
          <div key={label} className="border-b border-white/5 pb-3">
            <dt className="text-text-secondary text-xs mb-1">{label}</dt>
            <dd className="text-text-primary text-sm">{value}</dd>
          </div>
        ))}
      </div>
      <div className="flex gap-4">
        <Button variant="secondary" onClick={onBack} disabled={isSubmitting}>
          修正する
        </Button>
        <Button onClick={onSubmit} disabled={isSubmitting}>
          {isSubmitting ? "送信中..." : "送信する"}
        </Button>
      </div>
    </div>
  );
}
