"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { trialFormSchema, TrialFormSchemaType } from "@/lib/validation";
import { locations } from "@/data/locations";
import { programs } from "@/data/programs";
import FormField from "./FormField";
import TrialConfirm from "./TrialConfirm";
import Button from "@/components/ui/Button";
import Link from "next/link";

type FormStep = "input" | "confirm" | "complete";

export default function TrialForm() {
  const [step, setStep] = useState<FormStep>("input");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    trigger,
  } = useForm<TrialFormSchemaType>({
    resolver: zodResolver(trialFormSchema),
    defaultValues: {
      interestedPrograms: [],
      privacyAgreed: false as unknown as true,
    },
  });

  const inputClass =
    "w-full bg-background border border-white/10 rounded px-4 py-3 text-text-primary text-sm focus:border-gold focus:outline-none transition-colors";
  const selectClass =
    "w-full bg-background border border-white/10 rounded px-4 py-3 text-text-primary text-sm focus:border-gold focus:outline-none transition-colors appearance-none";

  const handleConfirm = async () => {
    const isValid = await trigger();
    if (isValid) {
      setStep("confirm");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setStep("input");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setServerError("");

    try {
      const data = getValues();
      const res = await fetch("/api/trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        setServerError(result.message || "送信に失敗しました");
        setIsSubmitting(false);
        return;
      }

      setStep("complete");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setServerError("送信に失敗しました。時間をおいて再度お試しください。");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (step === "complete") {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading text-2xl font-bold text-text-primary mb-4">
          お申し込みありがとうございます
        </h3>
        <p className="text-text-secondary mb-2">
          体験トレーニングのお申し込みを受け付けました。
        </p>
        <p className="text-text-secondary mb-8">
          24時間以内にスタッフよりご連絡いたします。
        </p>
        <Button href="/">トップページに戻る</Button>
      </div>
    );
  }

  if (step === "confirm") {
    return (
      <>
        {serverError && (
          <div className="mb-6 p-4 bg-error/10 border border-error/30 rounded text-error text-sm">
            {serverError}
          </div>
        )}
        <TrialConfirm
          data={getValues()}
          onBack={handleBack}
          onSubmit={handleFinalSubmit}
          isSubmitting={isSubmitting}
        />
      </>
    );
  }

  return (
    <form onSubmit={handleSubmit(() => handleConfirm())}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <FormField label="お名前（姓）" error={errors.lastName?.message} required>
          <input {...register("lastName")} className={inputClass} placeholder="松本" />
        </FormField>
        <FormField label="お名前（名）" error={errors.firstName?.message} required>
          <input {...register("firstName")} className={inputClass} placeholder="拓也" />
        </FormField>
        <FormField label="フリガナ（セイ）" error={errors.lastNameKana?.message} required>
          <input {...register("lastNameKana")} className={inputClass} placeholder="マツモト" />
        </FormField>
        <FormField label="フリガナ（メイ）" error={errors.firstNameKana?.message} required>
          <input {...register("firstNameKana")} className={inputClass} placeholder="タクヤ" />
        </FormField>
      </div>

      <FormField label="メールアドレス" error={errors.email?.message} required>
        <input {...register("email")} type="email" className={inputClass} placeholder="example@email.com" />
      </FormField>

      <FormField label="電話番号" error={errors.phone?.message} required>
        <input {...register("phone")} type="tel" className={inputClass} placeholder="09012345678" />
      </FormField>

      <FormField label="希望店舗" error={errors.locationId?.message} required>
        <select {...register("locationId")} className={selectClass}>
          <option value="">選択してください</option>
          {locations.map((loc) => (
            <option key={loc.id} value={loc.id}>
              {loc.name}
            </option>
          ))}
        </select>
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <FormField label="希望日時（第1希望）" error={errors.preferredDate1?.message} required>
          <input
            {...register("preferredDate1")}
            type="datetime-local"
            className={inputClass}
          />
        </FormField>
        <FormField label="希望日時（第2希望）" error={errors.preferredDate2?.message}>
          <input
            {...register("preferredDate2")}
            type="datetime-local"
            className={inputClass}
          />
        </FormField>
      </div>

      <FormField label="興味のあるプログラム">
        <div className="flex flex-wrap gap-4">
          {programs.map((program) => (
            <label
              key={program.id}
              className="flex items-center gap-2 text-text-secondary text-sm cursor-pointer hover:text-text-primary transition-colors"
            >
              <input
                type="checkbox"
                value={program.id}
                {...register("interestedPrograms")}
                className="w-4 h-4 accent-gold"
              />
              {program.name}
            </label>
          ))}
        </div>
      </FormField>

      <FormField label="目標・相談内容" error={errors.goals?.message}>
        <textarea
          {...register("goals")}
          className={`${inputClass} h-32 resize-none`}
          placeholder="体重を10kg落としたい、姿勢を改善したい等"
        />
      </FormField>

      <FormField label="" error={errors.privacyAgreed?.message}>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register("privacyAgreed")}
            className="w-4 h-4 mt-1 accent-gold"
          />
          <span className="text-text-secondary text-sm">
            <Link href="#" className="text-gold underline">
              プライバシーポリシー
            </Link>
            に同意します
          </span>
        </label>
      </FormField>

      <div className="mt-8">
        <Button type="submit" size="lg" className="w-full md:w-auto">
          確認画面へ
        </Button>
      </div>
    </form>
  );
}
