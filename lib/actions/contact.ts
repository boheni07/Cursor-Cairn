"use server";

// Design Ref: §6 Server Action — 문의 폼 처리
// Plan SC: SC-07 — 문의 폼 제출 정상 작동

import { z } from "zod";

const ContactSchema = z.object({
  name: z.string().min(2, "이름은 2자 이상 입력해주세요.").max(50),
  email: z.string().email("올바른 이메일 주소를 입력해주세요."),
  organization: z.string().max(100).optional(),
  type: z.enum(["partnership", "pilot", "general"], {
    error: () => ({ message: "문의 유형을 선택해주세요." }),
  }),
  message: z
    .string()
    .min(10, "10자 이상 입력해주세요.")
    .max(1000, "1000자 이하로 입력해주세요."),
});

export type ContactFormState = {
  success: boolean;
  errors?: Partial<Record<keyof z.infer<typeof ContactSchema> | "root", string>>;
  message?: string;
};

export async function submitContact(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    organization: formData.get("organization") || undefined,
    type: formData.get("type"),
    message: formData.get("message"),
  };

  const parsed = ContactSchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      success: false,
      errors: Object.fromEntries(
        Object.entries(fieldErrors).map(([k, v]) => [k, v?.[0] ?? ""])
      ),
    };
  }

  // Resend 이메일 발송 (LQ-02: Resend API 키 환경변수 필요)
  // 환경변수 미설정 시 콘솔 로그로 대체
  if (process.env.RESEND_API_KEY) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "Cairn 문의 <contact@cairn.kr>",
        to: process.env.CONTACT_EMAIL ?? "team@cairn.kr",
        subject: `[${parsed.data.type}] ${parsed.data.name} - ${parsed.data.organization ?? "개인"}`,
        text: `이름: ${parsed.data.name}\n이메일: ${parsed.data.email}\n기관: ${parsed.data.organization ?? "-"}\n유형: ${parsed.data.type}\n\n${parsed.data.message}`,
      });
    } catch {
      return {
        success: false,
        errors: { root: "메일 전송 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." },
      };
    }
  } else {
    // 개발 환경 fallback
    console.log("[Contact Form]", JSON.stringify(parsed.data, null, 2));
  }

  return {
    success: true,
    message: "문의가 접수되었습니다. 영업일 2일 이내로 답변드리겠습니다.",
  };
}
