import { NextRequest, NextResponse } from "next/server";
import { trialFormSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { resend } from "@/lib/resend";
import { buildAdminEmailHtml, buildAutoReplyHtml } from "@/lib/email-templates";

export async function POST(request: NextRequest) {
  try {
    // Rate limit
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          success: false,
          message: "送信回数の上限に達しました。しばらく経ってからお試しください",
        },
        { status: 429 }
      );
    }

    // Parse body
    const body = await request.json();

    // Validate
    const result = trialFormSchema.safeParse(body);
    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          errors[err.path[0] as string] = err.message;
        }
      });
      return NextResponse.json(
        {
          success: false,
          message: "入力内容に誤りがあります",
          errors,
        },
        { status: 400 }
      );
    }

    const data = result.data;
    const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
    const fromEmail = "noreply@irongatefitness.jp";

    // Sanitize user input for email subject (prevent header injection)
    const safeName = `${data.lastName}${data.firstName}`
      .replace(/[\r\n]/g, "")
      .slice(0, 40);

    // Send admin notification
    try {
      await resend.emails.send({
        from: `IRON GATE FITNESS <${fromEmail}>`,
        to: adminEmail,
        subject: `【体験申込】${safeName}様 - IRON GATE FITNESS`,
        html: buildAdminEmailHtml(data),
      });
    } catch (emailError) {
      console.error("Admin email failed:", emailError);
    }

    // Send auto-reply
    try {
      await resend.emails.send({
        from: `IRON GATE FITNESS <${fromEmail}>`,
        to: data.email,
        subject: "【IRON GATE FITNESS】体験申込を受け付けました",
        html: buildAutoReplyHtml(data),
      });
    } catch (emailError) {
      console.error("Auto-reply email failed:", emailError);
    }

    return NextResponse.json({
      success: true,
      message: "体験申込を受け付けました",
    });
  } catch (error) {
    console.error("Trial form submission error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "送信に失敗しました。時間をおいて再度お試しください",
      },
      { status: 500 }
    );
  }
}
