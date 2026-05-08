"use server";

import { z } from "zod";
import { sendEmail } from "@/lib/email";
import { NEWSLETTER_FROM } from "@/lib/site";

const NewsletterSchema = z.object({
  email: z.string().email("올바른 이메일 주소를 입력해주세요."),
});

export type NewsletterFormState = {
  success: boolean;
  error?: string;
};

export async function subscribeNewsletter(
  _prev: NewsletterFormState,
  formData: FormData
): Promise<NewsletterFormState> {
  const parsed = NewsletterSchema.safeParse({ email: formData.get("email") });

  if (!parsed.success) {
    return { success: false, error: parsed.error.flatten().fieldErrors.email?.[0] };
  }

  const result = await sendEmail({
    from: NEWSLETTER_FROM,
    to: parsed.data.email,
    subject: "Cairn 뉴스레터 구독 완료",
    text: "Cairn 뉴스레터를 구독해주셔서 감사합니다. 새로운 기능과 복지 정책 소식을 가장 먼저 전해드리겠습니다.\n\n— Cairn 팀",
  });

  if (!result.ok && result.reason === "send_failed") {
    return { success: false, error: "구독 처리 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." };
  }

  return { success: true };
}
