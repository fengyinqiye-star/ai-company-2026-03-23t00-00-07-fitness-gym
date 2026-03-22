/**
 * 静的データの整合性テスト
 * 要件定義書に基づくデータの完全性と正確性を検証
 */
import { programs } from "@/data/programs";
import { trainers } from "@/data/trainers";
import { locations } from "@/data/locations";
import { pricingPlans } from "@/data/pricing";
import { beforeAfterCases } from "@/data/results";
import { faqItems } from "@/data/faq";
import { navItems } from "@/data/navigation";
import { siteConfig } from "@/data/site";

describe("プログラムデータ", () => {
  it("4つのプログラムが存在する", () => {
    expect(programs).toHaveLength(4);
  });

  it("ダイエット・筋肉増量・姿勢改善・ボクシングの4コースが含まれる", () => {
    const ids = programs.map((p) => p.id);
    expect(ids).toContain("diet");
    expect(ids).toContain("muscle");
    expect(ids).toContain("posture");
    expect(ids).toContain("boxing");
  });

  it("各プログラムに必要なフィールドが全て存在する", () => {
    programs.forEach((p) => {
      expect(p.id).toBeTruthy();
      expect(p.name).toBeTruthy();
      expect(p.slug).toBeTruthy();
      expect(p.tagline).toBeTruthy();
      expect(p.description).toBeTruthy();
      expect(p.targetAudience).toBeTruthy();
      expect(p.trainingContent.length).toBeGreaterThan(0);
      expect(p.expectedResults).toBeTruthy();
      expect(p.recommendedFrequency).toBeTruthy();
      expect(p.duration).toBeTruthy();
      expect(p.image).toBeTruthy();
    });
  });
});

describe("トレーナーデータ", () => {
  it("トレーナーが存在する", () => {
    expect(trainers.length).toBeGreaterThanOrEqual(1);
  });

  it("全3店舗にトレーナーが所属している", () => {
    const locationIds = new Set(trainers.map((t) => t.locationId));
    expect(locationIds).toContain("roppongi");
    expect(locationIds).toContain("shibuya");
    expect(locationIds).toContain("ginza");
  });

  it("各トレーナーに必要なフィールドが全て存在する", () => {
    trainers.forEach((t) => {
      expect(t.id).toBeTruthy();
      expect(t.name).toBeTruthy();
      expect(t.nameEn).toBeTruthy();
      expect(t.role).toBeTruthy();
      expect(t.locationId).toBeTruthy();
      expect(t.certifications.length).toBeGreaterThan(0);
      expect(t.specialties.length).toBeGreaterThan(0);
      expect(t.message).toBeTruthy();
      expect(t.image).toBeTruthy();
      expect(t.experience).toBeTruthy();
    });
  });

  it("トレーナーのlocationIdが有効な店舗IDである", () => {
    const validLocationIds = locations.map((l) => l.id);
    trainers.forEach((t) => {
      expect(validLocationIds).toContain(t.locationId);
    });
  });
});

describe("店舗データ", () => {
  it("3店舗が存在する", () => {
    expect(locations).toHaveLength(3);
  });

  it("六本木・渋谷・銀座の3店舗が含まれる", () => {
    const ids = locations.map((l) => l.id);
    expect(ids).toContain("roppongi");
    expect(ids).toContain("shibuya");
    expect(ids).toContain("ginza");
  });

  it("各店舗に必要なフィールドが全て存在する", () => {
    locations.forEach((l) => {
      expect(l.id).toBeTruthy();
      expect(l.name).toBeTruthy();
      expect(l.address).toBeTruthy();
      expect(l.phone).toBeTruthy();
      expect(l.hours).toBeTruthy();
      expect(l.access).toBeTruthy();
      expect(l.nearestStation).toBeTruthy();
      expect(l.facilities.length).toBeGreaterThan(0);
      expect(l.images.length).toBeGreaterThanOrEqual(3);
    });
  });

  it("全店舗が24時間営業である", () => {
    locations.forEach((l) => {
      expect(l.hours).toContain("24時間");
    });
  });
});

describe("料金プランデータ", () => {
  it("3つのプランが存在する", () => {
    expect(pricingPlans).toHaveLength(3);
  });

  it("月額・回数券・体験の3プランが含まれる", () => {
    const types = pricingPlans.map((p) => p.type);
    expect(types).toContain("monthly");
    expect(types).toContain("ticket");
    expect(types).toContain("trial");
  });

  it("推奨プランが1つだけ設定されている", () => {
    const recommended = pricingPlans.filter((p) => p.recommended);
    expect(recommended).toHaveLength(1);
  });

  it("推奨プランは月額プランである", () => {
    const recommended = pricingPlans.find((p) => p.recommended);
    expect(recommended?.type).toBe("monthly");
  });

  it("各プランに必要なフィールドが全て存在する", () => {
    pricingPlans.forEach((p) => {
      expect(p.id).toBeTruthy();
      expect(p.name).toBeTruthy();
      expect(p.type).toBeTruthy();
      expect(p.price).toBeGreaterThan(0);
      expect(p.priceLabel).toBeTruthy();
      expect(p.features.length).toBeGreaterThan(0);
      expect(p.targetAudience).toBeTruthy();
    });
  });
});

describe("ビフォーアフター事例データ", () => {
  it("6名分の事例が存在する", () => {
    expect(beforeAfterCases).toHaveLength(6);
  });

  it("各事例に必要なフィールドが全て存在する", () => {
    beforeAfterCases.forEach((c) => {
      expect(c.id).toBeTruthy();
      expect(c.nickname).toBeTruthy();
      expect(c.age).toBeTruthy();
      expect(c.gender).toBeTruthy();
      expect(c.program).toBeTruthy();
      expect(c.duration).toBeTruthy();
      expect(c.beforeImage).toBeTruthy();
      expect(c.afterImage).toBeTruthy();
      expect(c.comment).toBeTruthy();
      expect(c.metrics).toBeDefined();
    });
  });

  it("各事例にメトリクス(体重・体脂肪率)が含まれる", () => {
    beforeAfterCases.forEach((c) => {
      expect(c.metrics.weightBefore).toBeTruthy();
      expect(c.metrics.weightAfter).toBeTruthy();
      expect(c.metrics.bodyFatBefore).toBeTruthy();
      expect(c.metrics.bodyFatAfter).toBeTruthy();
    });
  });
});

describe("FAQデータ", () => {
  it("15件以上のFAQが存在する", () => {
    expect(faqItems.length).toBeGreaterThanOrEqual(15);
  });

  it("4つのカテゴリに分類されている", () => {
    const categories = new Set(faqItems.map((f) => f.category));
    expect(categories.size).toBeGreaterThanOrEqual(4);
    expect(categories).toContain("入会について");
    expect(categories).toContain("トレーニングについて");
    expect(categories).toContain("料金について");
    expect(categories).toContain("施設について");
  });

  it("各FAQに必要なフィールドが全て存在する", () => {
    faqItems.forEach((f) => {
      expect(f.id).toBeTruthy();
      expect(f.category).toBeTruthy();
      expect(f.question).toBeTruthy();
      expect(f.answer).toBeTruthy();
      expect(f.order).toBeGreaterThanOrEqual(1);
    });
  });
});

describe("ナビゲーションデータ", () => {
  it("7つのナビゲーション項目が存在する", () => {
    expect(navItems).toHaveLength(7);
  });

  it("全ページへのリンクが含まれる", () => {
    const hrefs = navItems.map((n) => n.href);
    expect(hrefs).toContain("/");
    expect(hrefs).toContain("/programs");
    expect(hrefs).toContain("/trainers");
    expect(hrefs).toContain("/pricing");
    expect(hrefs).toContain("/locations");
    expect(hrefs).toContain("/results");
    expect(hrefs).toContain("/faq");
  });
});

describe("サイト設定データ", () => {
  it("必要なフィールドが全て存在する", () => {
    expect(siteConfig.name).toBe("IRON GATE FITNESS");
    expect(siteConfig.description).toBeTruthy();
    expect(siteConfig.url).toBeTruthy();
    expect(siteConfig.ogImage).toBeTruthy();
    expect(siteConfig.email).toBeTruthy();
    expect(siteConfig.phone).toBeTruthy();
  });
});
