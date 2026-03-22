import type { Metadata } from "next";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "送信完了",
  description: "体験申込の送信が完了しました。",
};

export default function ThanksPage() {
  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-8 h-8 text-success"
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
          </div>
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-text-primary mb-4">
            お申し込みありがとうございます
          </h1>
          <p className="text-text-secondary mb-2">
            体験トレーニングのお申し込みを受け付けました。
          </p>
          <p className="text-text-secondary mb-8">
            24時間以内にスタッフよりご連絡いたします。
          </p>
          <Button href="/">トップページに戻る</Button>
        </div>
      </section>
    </div>
  );
}
