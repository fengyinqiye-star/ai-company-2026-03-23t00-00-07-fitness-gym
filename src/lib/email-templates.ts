import { TrialFormSchemaType } from "./validation";
import { locations } from "@/data/locations";
import { programs } from "@/data/programs";

/**
 * HTMLエスケープ関数: ユーザー入力をHTML内に安全に埋め込む
 */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getLocationName(id: string): string {
  return locations.find((l) => l.id === id)?.name || escapeHtml(id);
}

function getProgramNames(ids?: string[]): string {
  if (!ids || ids.length === 0) return "未選択";
  return ids
    .map((id) => programs.find((p) => p.id === id)?.name || escapeHtml(id))
    .join(", ");
}

export function buildAdminEmailHtml(data: TrialFormSchemaType): string {
  const s = {
    lastName: escapeHtml(data.lastName),
    firstName: escapeHtml(data.firstName),
    lastNameKana: escapeHtml(data.lastNameKana),
    firstNameKana: escapeHtml(data.firstNameKana),
    email: escapeHtml(data.email),
    phone: escapeHtml(data.phone),
    preferredDate1: escapeHtml(data.preferredDate1),
    preferredDate2: data.preferredDate2 ? escapeHtml(data.preferredDate2) : "未入力",
    goals: data.goals ? escapeHtml(data.goals) : "未入力",
  };

  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #C9A84C; border-bottom: 2px solid #C9A84C; padding-bottom: 10px;">
        体験申込通知
      </h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">お名前</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${s.lastName} ${s.firstName}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">フリガナ</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${s.lastNameKana} ${s.firstNameKana}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">メール</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${s.email}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">電話番号</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${s.phone}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">希望店舗</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${getLocationName(data.locationId)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">第1希望日時</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${s.preferredDate1}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">第2希望日時</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${s.preferredDate2}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">興味のあるプログラム</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${getProgramNames(data.interestedPrograms)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">目標・相談内容</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${s.goals}</td></tr>
      </table>
    </div>
  `;
}

export function buildAutoReplyHtml(data: TrialFormSchemaType): string {
  const s = {
    lastName: escapeHtml(data.lastName),
    firstName: escapeHtml(data.firstName),
    preferredDate1: escapeHtml(data.preferredDate1),
    preferredDate2: data.preferredDate2 ? escapeHtml(data.preferredDate2) : null,
  };

  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <div style="background: #0A0A0A; padding: 30px; text-align: center;">
        <h1 style="color: #C9A84C; margin: 0; font-size: 24px;">IRON GATE FITNESS</h1>
      </div>
      <div style="padding: 30px;">
        <p>${s.lastName} ${s.firstName} 様</p>
        <p>この度は体験トレーニングにお申し込みいただき、誠にありがとうございます。</p>
        <p>以下の内容でお申し込みを受け付けいたしました。</p>
        <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 5px 0;"><strong>希望店舗:</strong> ${getLocationName(data.locationId)}</p>
          <p style="margin: 5px 0;"><strong>第1希望日時:</strong> ${s.preferredDate1}</p>
          ${s.preferredDate2 ? `<p style="margin: 5px 0;"><strong>第2希望日時:</strong> ${s.preferredDate2}</p>` : ""}
        </div>
        <p>24時間以内にスタッフよりご連絡させていただきます。</p>
        <p>ご不明な点がございましたら、お気軽にお問い合わせください。</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;" />
        <p style="font-size: 12px; color: #999;">
          IRON GATE FITNESS<br />
          TEL: 03-1234-5678<br />
          Email: info@irongatefitness.jp
        </p>
      </div>
    </div>
  `;
}
