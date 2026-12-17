import { NextResponse } from "next/server";
import { z } from "zod";

const consultationSchema = z.object({
  fullName: z.string().trim().min(2, "Vui lòng nhập họ và tên."),
  phoneOrZalo: z
    .string()
    .trim()
    .min(8, "Vui lòng nhập số điện thoại hoặc Zalo hợp lệ."),
  facebookUrl: z.string().trim().optional().default(""),
  targetSchoolMajor: z.string().trim().optional().default(""),
  subjectGroup: z.string().trim().optional().default(""),
  learningMode: z.string().trim().optional().default(""),
  goalAndSchedule: z.string().trim().optional().default(""),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = consultationSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Thông tin chưa hợp lệ.";
      return NextResponse.json(
        { ok: false, message: firstIssue },
        { status: 400 }
      );
    }

    // Ready to forward to Google Sheets / Zalo OA / CRM webhook via env var
    if (process.env.CONSULTATION_WEBHOOK_URL) {
      await fetch(process.env.CONSULTATION_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "molystudy-homepage",
          submittedAt: new Date().toISOString(),
          ...parsed.data,
        }),
      });
    }

    return NextResponse.json({
      ok: true,
      message:
        "Đăng ký tư vấn thành công! Đội ngũ MolyStudy sẽ liên hệ qua Zalo/SĐT của bạn trong khung giờ hỗ trợ.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Không thể gửi đăng ký lúc này. Vui lòng thử lại hoặc nhắn Zalo 0812 352 005." },
      { status: 500 }
    );
  }
}
