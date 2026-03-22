/**
 * メールテンプレートのテスト
 * 管理者通知メール・自動返信メールのHTML生成を検証
 */
import { buildAdminEmailHtml, buildAutoReplyHtml } from "@/lib/email-templates";
import { TrialFormSchemaType } from "@/lib/validation";

const mockData: TrialFormSchemaType = {
  lastName: "松本",
  firstName: "拓也",
  lastNameKana: "マツモト",
  firstNameKana: "タクヤ",
  email: "test@example.com",
  phone: "09012345678",
  locationId: "roppongi",
  preferredDate1: "2026-04-01T10:00",
  preferredDate2: "2026-04-02T14:00",
  goals: "ダイエットしたい",
  interestedPrograms: ["diet", "boxing"],
  privacyAgreed: true,
};

describe("buildAdminEmailHtml", () => {
  it("管理者向けメールHTMLが生成される", () => {
    const html = buildAdminEmailHtml(mockData);
    expect(html).toBeTruthy();
    expect(typeof html).toBe("string");
  });

  it("申込者の名前が含まれる", () => {
    const html = buildAdminEmailHtml(mockData);
    expect(html).toContain("松本");
    expect(html).toContain("拓也");
  });

  it("フリガナが含まれる", () => {
    const html = buildAdminEmailHtml(mockData);
    expect(html).toContain("マツモト");
    expect(html).toContain("タクヤ");
  });

  it("メールアドレスが含まれる", () => {
    const html = buildAdminEmailHtml(mockData);
    expect(html).toContain("test@example.com");
  });

  it("電話番号が含まれる", () => {
    const html = buildAdminEmailHtml(mockData);
    expect(html).toContain("09012345678");
  });

  it("店舗名が含まれる", () => {
    const html = buildAdminEmailHtml(mockData);
    expect(html).toContain("六本木");
  });

  it("第1希望日時が含まれる", () => {
    const html = buildAdminEmailHtml(mockData);
    expect(html).toContain("2026-04-01T10:00");
  });

  it("第2希望日時が含まれる", () => {
    const html = buildAdminEmailHtml(mockData);
    expect(html).toContain("2026-04-02T14:00");
  });

  it("目標・相談内容が含まれる", () => {
    const html = buildAdminEmailHtml(mockData);
    expect(html).toContain("ダイエットしたい");
  });

  it("第2希望日時が未入力の場合「未入力」と表示される", () => {
    const data = { ...mockData, preferredDate2: undefined };
    const html = buildAdminEmailHtml(data);
    expect(html).toContain("未入力");
  });

  it("プログラム名が含まれる", () => {
    const html = buildAdminEmailHtml(mockData);
    expect(html).toContain("ダイエットプログラム");
    expect(html).toContain("ボクシングフィットネス");
  });
});

describe("buildAutoReplyHtml", () => {
  it("自動返信メールHTMLが生成される", () => {
    const html = buildAutoReplyHtml(mockData);
    expect(html).toBeTruthy();
    expect(typeof html).toBe("string");
  });

  it("申込者の名前が含まれる", () => {
    const html = buildAutoReplyHtml(mockData);
    expect(html).toContain("松本");
    expect(html).toContain("拓也");
  });

  it("IRON GATE FITNESSのブランド名が含まれる", () => {
    const html = buildAutoReplyHtml(mockData);
    expect(html).toContain("IRON GATE FITNESS");
  });

  it("店舗名が含まれる", () => {
    const html = buildAutoReplyHtml(mockData);
    expect(html).toContain("六本木");
  });

  it("24時間以内の連絡案内が含まれる", () => {
    const html = buildAutoReplyHtml(mockData);
    expect(html).toContain("24時間以内");
  });

  it("第2希望日時がある場合は表示される", () => {
    const html = buildAutoReplyHtml(mockData);
    expect(html).toContain("2026-04-02T14:00");
  });

  it("第2希望日時がない場合は表示されない", () => {
    const data = { ...mockData, preferredDate2: undefined };
    const html = buildAutoReplyHtml(data);
    expect(html).not.toContain("第2希望日時");
  });
});
