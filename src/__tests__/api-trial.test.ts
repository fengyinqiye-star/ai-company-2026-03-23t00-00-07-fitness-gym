/**
 * API Route /api/trial のテスト
 * リクエスト処理、バリデーション、レート制限、エラーハンドリングを検証
 *
 * NextRequest は jsdom で Request が未定義のため直接テスト不可。
 * 代わりにルートハンドラのロジック（validation, rate-limit, email-templates）を
 * 単体でテストし、統合部分はコード検査で補完する。
 */

import * as fs from "fs";
import * as path from "path";
import { trialFormSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { buildAdminEmailHtml, buildAutoReplyHtml } from "@/lib/email-templates";

const routeCode = fs.readFileSync(
  path.resolve(__dirname, "../app/api/trial/route.ts"),
  "utf-8"
);

const validData = {
  lastName: "松本",
  firstName: "拓也",
  lastNameKana: "マツモト",
  firstNameKana: "タクヤ",
  email: "test@example.com",
  phone: "09012345678",
  locationId: "roppongi",
  preferredDate1: "2026-04-01T10:00",
  privacyAgreed: true as const,
};

describe("API /api/trial ルートハンドラ: コード構造検証", () => {
  it("POST ハンドラがエクスポートされている", () => {
    expect(routeCode).toContain("export async function POST");
  });

  it("リクエストボディをJSONとしてパースしている", () => {
    expect(routeCode).toContain("request.json()");
  });

  it("Zodバリデーションを使用している", () => {
    expect(routeCode).toContain("trialFormSchema.safeParse");
  });

  it("レート制限チェックを行っている", () => {
    expect(routeCode).toContain("checkRateLimit");
  });

  it("管理者メール送信を行っている", () => {
    expect(routeCode).toContain("buildAdminEmailHtml");
    expect(routeCode).toContain("resend.emails.send");
  });

  it("自動返信メール送信を行っている", () => {
    expect(routeCode).toContain("buildAutoReplyHtml");
  });

  it("正常時に200レスポンスを返す", () => {
    expect(routeCode).toContain("success: true");
    expect(routeCode).toContain("体験申込を受け付けました");
  });

  it("バリデーションエラー時に400を返す", () => {
    expect(routeCode).toContain("status: 400");
  });

  it("レート制限超過時に429を返す", () => {
    expect(routeCode).toContain("status: 429");
  });

  it("サーバーエラー時に500を返す", () => {
    expect(routeCode).toContain("status: 500");
  });

  it("メール送信エラーが個別にハンドリングされている", () => {
    expect(routeCode).toContain("Admin email failed");
    expect(routeCode).toContain("Auto-reply email failed");
  });

  it("管理者メールの件名に申込者名が含まれる", () => {
    expect(routeCode).toContain("${data.lastName}${data.firstName}");
  });

  it("環境変数からADMIN_EMAILを取得している", () => {
    expect(routeCode).toContain("process.env.ADMIN_EMAIL");
  });

  it("フォールバックのメールアドレスが設定されている", () => {
    expect(routeCode).toContain("admin@example.com");
  });
});

describe("API /api/trial: バリデーション統合テスト", () => {
  it("正常なデータがバリデーションを通過する", () => {
    const result = trialFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("空の firstName でバリデーションエラーとなる", () => {
    const result = trialFormSchema.safeParse({ ...validData, firstName: "" });
    expect(result.success).toBe(false);
  });

  it("不正なメールアドレスでバリデーションエラーとなる", () => {
    const result = trialFormSchema.safeParse({ ...validData, email: "invalid" });
    expect(result.success).toBe(false);
  });

  it("不正な電話番号でバリデーションエラーとなる", () => {
    const result = trialFormSchema.safeParse({ ...validData, phone: "abc" });
    expect(result.success).toBe(false);
  });

  it("privacyAgreed=false でバリデーションエラーとなる", () => {
    const result = trialFormSchema.safeParse({ ...validData, privacyAgreed: false });
    expect(result.success).toBe(false);
  });
});

describe("API /api/trial: レート制限統合テスト", () => {
  it("3回まではリクエストが許可される", () => {
    const ip = `api-test-${Date.now()}-1`;
    expect(checkRateLimit(ip)).toBe(true);
    expect(checkRateLimit(ip)).toBe(true);
    expect(checkRateLimit(ip)).toBe(true);
  });

  it("4回目のリクエストは拒否される", () => {
    const ip = `api-test-${Date.now()}-2`;
    checkRateLimit(ip);
    checkRateLimit(ip);
    checkRateLimit(ip);
    expect(checkRateLimit(ip)).toBe(false);
  });
});

describe("API /api/trial: メールテンプレート統合テスト", () => {
  it("管理者メールに申込者情報が含まれる", () => {
    const html = buildAdminEmailHtml(validData);
    expect(html).toContain("松本");
    expect(html).toContain("拓也");
    expect(html).toContain("test@example.com");
    expect(html).toContain("09012345678");
  });

  it("自動返信メールに申込者名が含まれる", () => {
    const html = buildAutoReplyHtml(validData);
    expect(html).toContain("松本");
    expect(html).toContain("拓也");
  });

  it("自動返信メールにブランド名が含まれる", () => {
    const html = buildAutoReplyHtml(validData);
    expect(html).toContain("IRON GATE FITNESS");
  });
});
