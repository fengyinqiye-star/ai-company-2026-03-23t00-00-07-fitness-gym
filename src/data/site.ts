import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "IRON GATE FITNESS",
  description:
    "六本木・渋谷・銀座の完全個室パーソナルトレーニングジム。24時間営業、栄養指導付きで結果にコミット。",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://iron-gate-fitness.vercel.app",
  ogImage: "/images/og-image.jpg",
  email: "info@irongatefitness.jp",
  phone: "03-1234-5678",
};
