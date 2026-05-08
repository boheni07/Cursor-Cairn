// Design Ref: §1.3 렌더링 전략 — SSG + Server Action
// Plan SC: SC-07 — 뉴스레터·문의 폼 제출 정상 작동

import type { Metadata } from "next";
import ContactForm from "@/components/landing/ContactForm";

export const metadata: Metadata = {
  title: "문의하기",
  description:
    "Cairn 기관 파일럿 신청, 파트너십 제안, 일반 문의를 남겨주세요. 영업일 2일 이내 답변드립니다.",
};

export default function ContactPage() {
  return (
    <section className="py-24 bg-misty-cream min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* 헤더 */}
        <div className="mb-12">
          <p className="text-[12px] font-medium tracking-[0.08em] text-stone-gray uppercase mb-3">
            Contact
          </p>
          <h1 className="text-[32px] font-medium text-slate-charcoal leading-[1.3] mb-4">
            함께 걷기 위한 첫 걸음
          </h1>
          <p className="text-[15px] text-stone-gray leading-[26px]">
            기관 파일럿 신청, 파트너십 제안, 또는 어떤 질문이든 환영합니다.
            <br />
            영업일 2일 이내로 답변드리겠습니다.
          </p>
        </div>

        {/* 문의 폼 */}
        <ContactForm />

      </div>
    </section>
  );
}
