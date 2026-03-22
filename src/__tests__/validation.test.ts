/**
 * Zodバリデーションスキーマのテスト
 * trialFormSchema の各フィールドバリデーションを網羅的に検証
 */
import { trialFormSchema } from "@/lib/validation";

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

describe("trialFormSchema", () => {
  it("正常なデータがバリデーションを通過する", () => {
    const result = trialFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("任意フィールドを含む正常なデータが通過する", () => {
    const result = trialFormSchema.safeParse({
      ...validData,
      preferredDate2: "2026-04-02T14:00",
      goals: "体重を10kg落としたい",
      interestedPrograms: ["diet", "boxing"],
    });
    expect(result.success).toBe(true);
  });

  // 姓のバリデーション
  describe("lastName", () => {
    it("空文字でエラー", () => {
      const result = trialFormSchema.safeParse({ ...validData, lastName: "" });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.errors.some((e) => e.path.includes("lastName"))).toBe(true);
      }
    });

    it("21文字以上でエラー", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        lastName: "あ".repeat(21),
      });
      expect(result.success).toBe(false);
    });

    it("20文字丁度で通過する", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        lastName: "あ".repeat(20),
      });
      expect(result.success).toBe(true);
    });
  });

  // 名のバリデーション
  describe("firstName", () => {
    it("空文字でエラー", () => {
      const result = trialFormSchema.safeParse({ ...validData, firstName: "" });
      expect(result.success).toBe(false);
    });

    it("21文字以上でエラー", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        firstName: "い".repeat(21),
      });
      expect(result.success).toBe(false);
    });
  });

  // フリガナ（姓）のバリデーション
  describe("lastNameKana", () => {
    it("空文字でエラー", () => {
      const result = trialFormSchema.safeParse({ ...validData, lastNameKana: "" });
      expect(result.success).toBe(false);
    });

    it("ひらがなでエラー", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        lastNameKana: "まつもと",
      });
      expect(result.success).toBe(false);
    });

    it("漢字でエラー", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        lastNameKana: "松本",
      });
      expect(result.success).toBe(false);
    });

    it("カタカナで通過する", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        lastNameKana: "マツモト",
      });
      expect(result.success).toBe(true);
    });

    it("長音符(ー)を含むカタカナで通過する", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        lastNameKana: "スミスー",
      });
      expect(result.success).toBe(true);
    });
  });

  // フリガナ（名）のバリデーション
  describe("firstNameKana", () => {
    it("空文字でエラー", () => {
      const result = trialFormSchema.safeParse({ ...validData, firstNameKana: "" });
      expect(result.success).toBe(false);
    });

    it("ひらがなでエラー", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        firstNameKana: "たくや",
      });
      expect(result.success).toBe(false);
    });
  });

  // メールアドレスのバリデーション
  describe("email", () => {
    it("空文字でエラー", () => {
      const result = trialFormSchema.safeParse({ ...validData, email: "" });
      expect(result.success).toBe(false);
    });

    it("不正な形式でエラー", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        email: "invalid-email",
      });
      expect(result.success).toBe(false);
    });

    it("@がない形式でエラー", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        email: "testexample.com",
      });
      expect(result.success).toBe(false);
    });

    it("正しい形式で通過する", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        email: "user@domain.co.jp",
      });
      expect(result.success).toBe(true);
    });
  });

  // 電話番号のバリデーション
  describe("phone", () => {
    it("空文字でエラー", () => {
      const result = trialFormSchema.safeParse({ ...validData, phone: "" });
      expect(result.success).toBe(false);
    });

    it("9桁以下でエラー", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        phone: "090123456",
      });
      expect(result.success).toBe(false);
    });

    it("10桁で通過する", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        phone: "0312345678",
      });
      expect(result.success).toBe(true);
    });

    it("11桁で通過する", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        phone: "09012345678",
      });
      expect(result.success).toBe(true);
    });

    it("ハイフン付きで通過する", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        phone: "090-1234-5678",
      });
      expect(result.success).toBe(true);
    });

    it("アルファベットが混ざるとエラー", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        phone: "090abcd5678",
      });
      expect(result.success).toBe(false);
    });
  });

  // 希望店舗のバリデーション
  describe("locationId", () => {
    it("空文字でエラー", () => {
      const result = trialFormSchema.safeParse({ ...validData, locationId: "" });
      expect(result.success).toBe(false);
    });
  });

  // 第1希望日時のバリデーション
  describe("preferredDate1", () => {
    it("空文字でエラー", () => {
      const result = trialFormSchema.safeParse({ ...validData, preferredDate1: "" });
      expect(result.success).toBe(false);
    });
  });

  // 第2希望日時は任意
  describe("preferredDate2", () => {
    it("未入力でも通過する", () => {
      const data = { ...validData };
      const result = trialFormSchema.safeParse(data);
      expect(result.success).toBe(true);
    });

    it("空文字でも通過する", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        preferredDate2: "",
      });
      expect(result.success).toBe(true);
    });
  });

  // 目標・相談内容のバリデーション
  describe("goals", () => {
    it("未入力でも通過する", () => {
      const result = trialFormSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("500文字以内で通過する", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        goals: "あ".repeat(500),
      });
      expect(result.success).toBe(true);
    });

    it("501文字以上でエラー", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        goals: "あ".repeat(501),
      });
      expect(result.success).toBe(false);
    });
  });

  // プライバシーポリシー同意のバリデーション
  describe("privacyAgreed", () => {
    it("falseでエラー", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        privacyAgreed: false,
      });
      expect(result.success).toBe(false);
    });

    it("trueで通過する", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        privacyAgreed: true,
      });
      expect(result.success).toBe(true);
    });
  });

  // 興味のあるプログラム
  describe("interestedPrograms", () => {
    it("空配列で通過する", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        interestedPrograms: [],
      });
      expect(result.success).toBe(true);
    });

    it("複数選択で通過する", () => {
      const result = trialFormSchema.safeParse({
        ...validData,
        interestedPrograms: ["diet", "muscle", "posture", "boxing"],
      });
      expect(result.success).toBe(true);
    });
  });
});
