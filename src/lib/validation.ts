import { z } from "zod";

const katakanaRegex = /^[ァ-ヴー]+$/;
const phoneRegex = /^[0-9\-]{10,13}$/;

export const trialFormSchema = z.object({
  lastName: z
    .string()
    .min(1, "姓を入力してください")
    .max(20, "20文字以内で入力してください"),
  firstName: z
    .string()
    .min(1, "名を入力してください")
    .max(20, "20文字以内で入力してください"),
  lastNameKana: z
    .string()
    .min(1, "セイを入力してください")
    .max(20, "20文字以内で入力してください")
    .regex(katakanaRegex, "カタカナで入力してください"),
  firstNameKana: z
    .string()
    .min(1, "メイを入力してください")
    .max(20, "20文字以内で入力してください")
    .regex(katakanaRegex, "カタカナで入力してください"),
  email: z
    .string()
    .min(1, "メールアドレスを入力してください")
    .email("有効なメールアドレスを入力してください"),
  phone: z
    .string()
    .min(1, "電話番号を入力してください")
    .regex(phoneRegex, "電話番号は10〜11桁の数字で入力してください"),
  locationId: z.string().min(1, "希望店舗を選択してください"),
  preferredDate1: z
    .string()
    .min(1, "第1希望日時を選択してください"),
  preferredDate2: z.string().optional(),
  goals: z.string().max(500, "500文字以内で入力してください").optional(),
  interestedPrograms: z.array(z.string()).optional(),
  privacyAgreed: z.literal(true, {
    errorMap: () => ({ message: "プライバシーポリシーに同意してください" }),
  }),
});

export type TrialFormSchemaType = z.infer<typeof trialFormSchema>;
