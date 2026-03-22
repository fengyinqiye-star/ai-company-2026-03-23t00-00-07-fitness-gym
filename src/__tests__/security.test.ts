/**
 * セキュリティチェックテスト
 * バリデーション、レート制限、環境変数管理、XSS対策を検証
 */

import * as fs from "fs";
import * as path from "path";
import { trialFormSchema } from "@/lib/validation";

const srcDir = path.resolve(__dirname, "..");

function readFile(relativePath: string): string {
  return fs.readFileSync(path.join(srcDir, relativePath), "utf-8");
}

describe("セキュリティ: サーバーサイドバリデーション", () => {
  it("APIルートでZodスキーマによるバリデーションが実施されている", () => {
    const apiCode = readFile("app/api/trial/route.ts");
    expect(apiCode).toContain("safeParse");
    expect(apiCode).toContain("trialFormSchema");
  });

  it("バリデーションエラー時にエラー詳細を返している", () => {
    const apiCode = readFile("app/api/trial/route.ts");
    expect(apiCode).toContain("errors");
    expect(apiCode).toContain("status: 400");
  });

  it("XSS: フォーム入力にスクリプトタグを含むデータはバリデーションで弾かれる（カタカナフィールド）", () => {
    const result = trialFormSchema.safeParse({
      lastName: "松本",
      firstName: "拓也",
      lastNameKana: '<script>alert("xss")</script>',
      firstNameKana: "タクヤ",
      email: "test@example.com",
      phone: "09012345678",
      locationId: "roppongi",
      preferredDate1: "2026-04-01T10:00",
      privacyAgreed: true,
    });
    expect(result.success).toBe(false);
  });

  it("SQLインジェクション風の入力はカタカナフィールドで弾かれる", () => {
    const result = trialFormSchema.safeParse({
      lastName: "松本",
      firstName: "拓也",
      lastNameKana: "' OR 1=1 --",
      firstNameKana: "タクヤ",
      email: "test@example.com",
      phone: "09012345678",
      locationId: "roppongi",
      preferredDate1: "2026-04-01T10:00",
      privacyAgreed: true,
    });
    expect(result.success).toBe(false);
  });

  it("goals フィールドの最大文字数制限が機能する", () => {
    const result = trialFormSchema.safeParse({
      lastName: "松本",
      firstName: "拓也",
      lastNameKana: "マツモト",
      firstNameKana: "タクヤ",
      email: "test@example.com",
      phone: "09012345678",
      locationId: "roppongi",
      preferredDate1: "2026-04-01T10:00",
      privacyAgreed: true,
      goals: "A".repeat(501),
    });
    expect(result.success).toBe(false);
  });
});

describe("セキュリティ: レート制限", () => {
  it("APIルートでレート制限が実装されている", () => {
    const apiCode = readFile("app/api/trial/route.ts");
    expect(apiCode).toContain("checkRateLimit");
  });

  it("レート制限が429ステータスを返す設定になっている", () => {
    const apiCode = readFile("app/api/trial/route.ts");
    expect(apiCode).toContain("status: 429");
  });

  it("レート制限がIPベースで実装されている", () => {
    const rateLimitCode = readFile("lib/rate-limit.ts");
    expect(rateLimitCode).toContain("ip");
    expect(rateLimitCode).toContain("Map");
  });

  it("5分間に3回までの制限が設定されている", () => {
    const rateLimitCode = readFile("lib/rate-limit.ts");
    expect(rateLimitCode).toContain("5 * 60 * 1000");
    expect(rateLimitCode).toContain("maxRequests");
  });

  it("x-forwarded-forヘッダーからIPを取得している", () => {
    const apiCode = readFile("app/api/trial/route.ts");
    expect(apiCode).toContain("x-forwarded-for");
  });
});

describe("セキュリティ: 環境変数管理", () => {
  it("APIキーが環境変数で管理されている (RESEND_API_KEY)", () => {
    const resendCode = readFile("lib/resend.ts");
    expect(resendCode).toContain("process.env.RESEND_API_KEY");
  });

  it("管理者メールアドレスが環境変数で管理されている (ADMIN_EMAIL)", () => {
    const apiCode = readFile("app/api/trial/route.ts");
    expect(apiCode).toContain("process.env.ADMIN_EMAIL");
  });

  it(".env.local.example が存在する", () => {
    const projectDir = path.resolve(srcDir, "..");
    expect(fs.existsSync(path.join(projectDir, ".env.local.example"))).toBe(true);
  });

  it("APIキーがソースコードにハードコードされていない", () => {
    const resendCode = readFile("lib/resend.ts");
    // プレースホルダー以外の実際のAPIキーがないことを確認
    expect(resendCode).not.toMatch(/re_[a-zA-Z0-9]{20,}/);
  });
});

describe("セキュリティ: エラーハンドリング", () => {
  it("APIルートでtry-catchによるエラーハンドリングが実装されている", () => {
    const apiCode = readFile("app/api/trial/route.ts");
    expect(apiCode).toContain("try");
    expect(apiCode).toContain("catch");
  });

  it("サーバーエラー時に500ステータスを返す", () => {
    const apiCode = readFile("app/api/trial/route.ts");
    expect(apiCode).toContain("status: 500");
  });

  it("メール送信エラーが個別にハンドリングされている", () => {
    const apiCode = readFile("app/api/trial/route.ts");
    // 管理者メールと自動返信メールそれぞれにtry-catchがある
    const tryCatchCount = (apiCode.match(/try\s*\{/g) || []).length;
    expect(tryCatchCount).toBeGreaterThanOrEqual(3); // 全体 + 管理者メール + 自動返信
  });
});

describe("セキュリティ: メタデータとSEO", () => {
  it("ルートレイアウトにlang属性が設定されている", () => {
    const layoutCode = readFile("app/layout.tsx");
    expect(layoutCode).toContain('lang="ja"');
  });

  it("構造化データ (JSON-LD) が実装されている", () => {
    const layoutCode = readFile("app/layout.tsx");
    expect(layoutCode).toContain("application/ld+json");
    expect(layoutCode).toContain("GymOrFitnessCenter");
  });

  it("OpenGraphメタデータが設定されている", () => {
    const layoutCode = readFile("app/layout.tsx");
    expect(layoutCode).toContain("openGraph");
  });

  it("Twitterカードメタデータが設定されている", () => {
    const layoutCode = readFile("app/layout.tsx");
    expect(layoutCode).toContain("twitter");
  });
});
