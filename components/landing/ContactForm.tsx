"use client";

// Design Ref: §2 파일 구조 — ContactForm (/contact 페이지)
// Plan SC: SC-07 — 폼 제출 E2E 정상 작동

import { useActionState } from "react";
import { submitContact, type ContactFormState } from "@/lib/actions/contact";

const INITIAL_STATE: ContactFormState = { success: false };

const INQUIRY_TYPES = [
  { value: "pilot", label: "기관 파일럿 신청" },
  { value: "partnership", label: "파트너십 제안" },
  { value: "general", label: "일반 문의" },
] as const;

export default function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, INITIAL_STATE);

  if (state.success) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center gap-4 py-16 text-center"
      >
        {/* 성공 아이콘 — Lantern Amber */}
        <div className="w-12 h-12 rounded-full bg-amber-10 border border-lantern-amber flex items-center justify-center">
          <svg className="w-5 h-5 text-lantern-amber" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
          </svg>
        </div>
        <h2 className="text-[20px] font-medium text-slate-charcoal">
          문의가 접수되었습니다.
        </h2>
        <p className="text-[15px] text-stone-gray">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form action={action} noValidate aria-label="문의 폼">
      {/* 루트 오류 */}
      {state.errors?.root && (
        <div role="alert" className="mb-6 p-4 bg-red-50 border border-trail-red rounded-lg text-[14px] text-trail-red">
          {state.errors.root}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">

        {/* 이름 */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-[14px] font-medium text-slate-charcoal">
            이름 <span aria-hidden="true" className="text-trail-red">*</span>
            <span className="sr-only">(필수)</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-describedby={state.errors?.name ? "name-error" : undefined}
            aria-invalid={!!state.errors?.name}
            className="px-3 py-2.5 rounded-lg border border-stone-30 text-slate-charcoal text-[15px] bg-misty-cream focus:border-stone-gray focus:outline-none transition-colors duration-[240ms] placeholder:text-stone-30"
            placeholder="홍길동"
          />
          {state.errors?.name && (
            <p id="name-error" role="alert" className="text-[13px] text-trail-red">
              {state.errors.name}
            </p>
          )}
        </div>

        {/* 이메일 */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-[14px] font-medium text-slate-charcoal">
            이메일 <span aria-hidden="true" className="text-trail-red">*</span>
            <span className="sr-only">(필수)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-describedby={state.errors?.email ? "email-error" : undefined}
            aria-invalid={!!state.errors?.email}
            className="px-3 py-2.5 rounded-lg border border-stone-30 text-slate-charcoal text-[15px] bg-misty-cream focus:border-stone-gray focus:outline-none transition-colors duration-[240ms] placeholder:text-stone-30"
            placeholder="name@organization.kr"
          />
          {state.errors?.email && (
            <p id="email-error" role="alert" className="text-[13px] text-trail-red">
              {state.errors.email}
            </p>
          )}
        </div>

        {/* 기관명 */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="organization" className="text-[14px] font-medium text-slate-charcoal">
            기관명 <span className="text-stone-gray font-regular text-[13px]">(선택)</span>
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            autoComplete="organization"
            className="px-3 py-2.5 rounded-lg border border-stone-30 text-slate-charcoal text-[15px] bg-misty-cream focus:border-stone-gray focus:outline-none transition-colors duration-[240ms] placeholder:text-stone-30"
            placeholder="OO 복지관 / OO 특수학교"
          />
        </div>

        {/* 문의 유형 */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="type" className="text-[14px] font-medium text-slate-charcoal">
            문의 유형 <span aria-hidden="true" className="text-trail-red">*</span>
            <span className="sr-only">(필수)</span>
          </label>
          <select
            id="type"
            name="type"
            required
            aria-describedby={state.errors?.type ? "type-error" : undefined}
            aria-invalid={!!state.errors?.type}
            className="px-3 py-2.5 rounded-lg border border-stone-30 text-slate-charcoal text-[15px] bg-misty-cream focus:border-stone-gray focus:outline-none transition-colors duration-[240ms] appearance-none"
          >
            <option value="">유형 선택</option>
            {INQUIRY_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          {state.errors?.type && (
            <p id="type-error" role="alert" className="text-[13px] text-trail-red">
              {state.errors.type}
            </p>
          )}
        </div>

        {/* 메시지 — 풀 너비 */}
        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <label htmlFor="message" className="text-[14px] font-medium text-slate-charcoal">
            문의 내용 <span aria-hidden="true" className="text-trail-red">*</span>
            <span className="sr-only">(필수)</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            aria-describedby={state.errors?.message ? "message-error" : undefined}
            aria-invalid={!!state.errors?.message}
            className="px-3 py-2.5 rounded-lg border border-stone-30 text-slate-charcoal text-[15px] bg-misty-cream focus:border-stone-gray focus:outline-none transition-colors duration-[240ms] placeholder:text-stone-30 resize-none"
            placeholder="문의 내용을 입력해주세요. (최소 10자)"
          />
          {state.errors?.message && (
            <p id="message-error" role="alert" className="text-[13px] text-trail-red">
              {state.errors.message}
            </p>
          )}
        </div>

      </div>

      {/* 제출 버튼 */}
      <div className="mt-6">
        <button
          type="submit"
          disabled={pending}
          aria-busy={pending}
          className="px-8 py-3 rounded-lg bg-lantern-amber text-slate-charcoal text-[15px] font-medium hover:opacity-90 disabled:opacity-50 transition-opacity duration-[240ms]"
        >
          {pending ? "전송 중…" : "문의 보내기"}
        </button>
        <p className="mt-3 text-[12px] text-stone-gray">
          영업일 2일 이내로 답변드립니다. 긴급 문의는 contact@cairn.kr로 연락해주세요.
        </p>
      </div>
    </form>
  );
}
