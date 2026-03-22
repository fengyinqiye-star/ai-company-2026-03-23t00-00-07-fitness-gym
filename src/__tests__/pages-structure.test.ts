/**
 * 機能要件チェック: ページ・コンポーネント構成の検証
 * 要件定義書に基づき、全8ページと共通コンポーネントの存在を確認
 */

import * as fs from "fs";
import * as path from "path";

const srcDir = path.resolve(__dirname, "..");

function fileExists(relativePath: string): boolean {
  return fs.existsSync(path.join(srcDir, relativePath));
}

describe("ページ実装確認 (全8ページ)", () => {
  it("トップページ (/) が存在する", () => {
    expect(fileExists("app/page.tsx")).toBe(true);
  });

  it("プログラム紹介ページ (/programs) が存在する", () => {
    expect(fileExists("app/programs/page.tsx")).toBe(true);
  });

  it("トレーナー紹介ページ (/trainers) が存在する", () => {
    expect(fileExists("app/trainers/page.tsx")).toBe(true);
  });

  it("料金プランページ (/pricing) が存在する", () => {
    expect(fileExists("app/pricing/page.tsx")).toBe(true);
  });

  it("店舗案内ページ (/locations) が存在する", () => {
    expect(fileExists("app/locations/page.tsx")).toBe(true);
  });

  it("ビフォーアフターページ (/results) が存在する", () => {
    expect(fileExists("app/results/page.tsx")).toBe(true);
  });

  it("体験申込フォームページ (/trial) が存在する", () => {
    expect(fileExists("app/trial/page.tsx")).toBe(true);
  });

  it("よくある質問ページ (/faq) が存在する", () => {
    expect(fileExists("app/faq/page.tsx")).toBe(true);
  });

  it("サンクスページ (/thanks) が存在する", () => {
    expect(fileExists("app/thanks/page.tsx")).toBe(true);
  });
});

describe("APIルート確認", () => {
  it("体験申込API (/api/trial) が存在する", () => {
    expect(fileExists("app/api/trial/route.ts")).toBe(true);
  });
});

describe("共通コンポーネント確認", () => {
  it("Header コンポーネントが存在する", () => {
    expect(fileExists("components/layout/Header.tsx")).toBe(true);
  });

  it("Footer コンポーネントが存在する", () => {
    expect(fileExists("components/layout/Footer.tsx")).toBe(true);
  });

  it("MobileNav コンポーネントが存在する", () => {
    expect(fileExists("components/layout/MobileNav.tsx")).toBe(true);
  });

  it("FixedCTA コンポーネントが存在する", () => {
    expect(fileExists("components/layout/FixedCTA.tsx")).toBe(true);
  });

  it("ルートレイアウト (layout.tsx) が存在する", () => {
    expect(fileExists("app/layout.tsx")).toBe(true);
  });
});

describe("セクションコンポーネント確認", () => {
  it("HeroSection が存在する", () => {
    expect(fileExists("components/sections/HeroSection.tsx")).toBe(true);
  });

  it("ProgramHighlight が存在する", () => {
    expect(fileExists("components/sections/ProgramHighlight.tsx")).toBe(true);
  });

  it("ProgramDetail が存在する", () => {
    expect(fileExists("components/sections/ProgramDetail.tsx")).toBe(true);
  });

  it("StatsSection が存在する", () => {
    expect(fileExists("components/sections/StatsSection.tsx")).toBe(true);
  });

  it("ResultsTeaser が存在する", () => {
    expect(fileExists("components/sections/ResultsTeaser.tsx")).toBe(true);
  });

  it("ResultCard が存在する", () => {
    expect(fileExists("components/sections/ResultCard.tsx")).toBe(true);
  });

  it("LocationDetail が存在する", () => {
    expect(fileExists("components/sections/LocationDetail.tsx")).toBe(true);
  });

  it("LocationsSummary が存在する", () => {
    expect(fileExists("components/sections/LocationsSummary.tsx")).toBe(true);
  });

  it("PricingCard が存在する", () => {
    expect(fileExists("components/sections/PricingCard.tsx")).toBe(true);
  });

  it("TrainerCard が存在する", () => {
    expect(fileExists("components/sections/TrainerCard.tsx")).toBe(true);
  });

  it("FAQCategory が存在する", () => {
    expect(fileExists("components/sections/FAQCategory.tsx")).toBe(true);
  });

  it("CTABanner が存在する", () => {
    expect(fileExists("components/sections/CTABanner.tsx")).toBe(true);
  });
});

describe("UIコンポーネント確認", () => {
  it("Button が存在する", () => {
    expect(fileExists("components/ui/Button.tsx")).toBe(true);
  });

  it("Card が存在する", () => {
    expect(fileExists("components/ui/Card.tsx")).toBe(true);
  });

  it("Badge が存在する", () => {
    expect(fileExists("components/ui/Badge.tsx")).toBe(true);
  });

  it("Accordion が存在する", () => {
    expect(fileExists("components/ui/Accordion.tsx")).toBe(true);
  });

  it("Tabs が存在する", () => {
    expect(fileExists("components/ui/Tabs.tsx")).toBe(true);
  });

  it("CountUp が存在する", () => {
    expect(fileExists("components/ui/CountUp.tsx")).toBe(true);
  });

  it("SectionHeading が存在する", () => {
    expect(fileExists("components/ui/SectionHeading.tsx")).toBe(true);
  });

  it("BeforeAfterSlider が存在する", () => {
    expect(fileExists("components/ui/BeforeAfterSlider.tsx")).toBe(true);
  });
});

describe("フォームコンポーネント確認", () => {
  it("TrialForm が存在する", () => {
    expect(fileExists("components/forms/TrialForm.tsx")).toBe(true);
  });

  it("TrialConfirm が存在する", () => {
    expect(fileExists("components/forms/TrialConfirm.tsx")).toBe(true);
  });

  it("FormField が存在する", () => {
    expect(fileExists("components/forms/FormField.tsx")).toBe(true);
  });
});

describe("アニメーションコンポーネント確認", () => {
  it("FadeInUp が存在する", () => {
    expect(fileExists("components/animations/FadeInUp.tsx")).toBe(true);
  });

  it("StaggerChildren が存在する", () => {
    expect(fileExists("components/animations/StaggerChildren.tsx")).toBe(true);
  });
});

describe("データファイル確認", () => {
  it("programs データが存在する", () => {
    expect(fileExists("data/programs.ts")).toBe(true);
  });

  it("trainers データが存在する", () => {
    expect(fileExists("data/trainers.ts")).toBe(true);
  });

  it("locations データが存在する", () => {
    expect(fileExists("data/locations.ts")).toBe(true);
  });

  it("pricing データが存在する", () => {
    expect(fileExists("data/pricing.ts")).toBe(true);
  });

  it("results データが存在する", () => {
    expect(fileExists("data/results.ts")).toBe(true);
  });

  it("faq データが存在する", () => {
    expect(fileExists("data/faq.ts")).toBe(true);
  });

  it("navigation データが存在する", () => {
    expect(fileExists("data/navigation.ts")).toBe(true);
  });

  it("site データが存在する", () => {
    expect(fileExists("data/site.ts")).toBe(true);
  });
});

describe("SEO関連ファイル確認", () => {
  it("sitemap.ts が存在する", () => {
    expect(fileExists("app/sitemap.ts")).toBe(true);
  });

  it("robots.ts が存在する", () => {
    expect(fileExists("app/robots.ts")).toBe(true);
  });
});

describe("型定義確認", () => {
  it("types/index.ts が存在する", () => {
    expect(fileExists("types/index.ts")).toBe(true);
  });
});

describe("ライブラリ確認", () => {
  it("validation ライブラリが存在する", () => {
    expect(fileExists("lib/validation.ts")).toBe(true);
  });

  it("rate-limit ライブラリが存在する", () => {
    expect(fileExists("lib/rate-limit.ts")).toBe(true);
  });

  it("email-templates ライブラリが存在する", () => {
    expect(fileExists("lib/email-templates.ts")).toBe(true);
  });

  it("resend ライブラリが存在する", () => {
    expect(fileExists("lib/resend.ts")).toBe(true);
  });

  it("animations ライブラリが存在する", () => {
    expect(fileExists("lib/animations.ts")).toBe(true);
  });
});
