"use server";

import { z } from "zod";
import { sendEmail } from "@/lib/email";
import { CONTACT_EMAIL, CONTACT_FROM } from "@/lib/site";

export const CONTACT_TYPES = [
  { value: "pilot", label: "기관 파일럿 신청" },
  { value: "partnership", label: "파트너십 제안" },
  { value: "general", label: "일반 문의" },
] as const;

const CONTACT_TYPE_VALUES = CONTACT_TYPES.map((t) => t.value) as [
  (typeof CONTACT_TYPES)[number]["value"],
  ...(typeof CONTACT_TYPES)[number]["value"][]
];

const ContactSchema = z.object({
  name: z.string().min(2, "이름은 2자 이상 입력해주세요.").max(50),
  email: z.string().email("올바른 이메일 주소를 입력해주세요."),
  organization: z.string().max(100).optional(),
  type: z.enum(CONTACT_TYPE_VALUES, {
    error: () => ({ message: "문의 유형을 선택해주세요." }),
  }),
  message: z
    .string()
    .min(10, "10자 이상 입력해주세요.")
    .max(1000, "1000자 이하로 입력해주세요."),
});

export type ContactFieldErrors = Partial<
  Record<keyof z.infer<typeof ContactSchema> | "root", string>
>;

export type ContactFormValues = {
  name: string;
  email: string;
  organization: string;
  type: string;
  message: string;
};

export type ContactFormState = {
  success: boolean;
  errors?: ContactFieldErrors;
  message?: string;
  values?: ContactFormValues;
};

function readValues(formData: FormData): ContactFormValues {
  return {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    organization: String(formData.get("organization") ?? ""),
    type: String(formData.get("type") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
}

export async function submitContact(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const values = readValues(formData);
  const parsed = ContactSchema.safeParse({
    ...values,
    organization: values.organization || undefined,
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const errors: ContactFieldErrors = {};
    for (const [k, v] of Object.entries(fieldErrors)) {
      const first = v?.[0];
      if (first) errors[k as keyof ContactFieldErrors] = first;
    }
    return { success: false, errors, values };
  }

  const result = await sendEmail({
    from: CONTACT_FROM,
    to: process.env.CONTACT_EMAIL ?? CONTACT_EMAIL,
    subject: `[${parsed.data.type}] ${parsed.data.name} - ${parsed.data.organization ?? "개인"}`,
    text: `이름: ${parsed.data.name}\n이메일: ${parsed.data.email}\n기관: ${parsed.data.organization ?? "-"}\n유형: ${parsed.data.type}\n\n${parsed.data.message}`,
  });

  if (!result.ok && result.reason === "send_failed") {
    return {
      success: false,
      errors: { root: "메일 전송 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." },
      values,
    };
  }

  return {
    success: true,
    message: "문의가 접수되었습니다. 영업일 2일 이내로 답변드리겠습니다.",
  };
}
