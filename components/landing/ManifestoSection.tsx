// Design Ref: §4.8 ManifestoSection (S-08)
// 배경: stone-70, 텍스트: stone-10, 폰트: serif (KoPub 바탕체) — 유일 적용

import { MANIFESTO_PARAGRAPHS } from "@/constants/landing";

export default function ManifestoSection() {
  return (
    <section
      aria-labelledby="manifesto-heading"
      className="py-14 bg-stone-70"
    >
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">

        {/* 섹션 레이블 */}
        <p
          id="manifesto-heading"
          className="text-[11px] font-medium tracking-[0.08em] text-stone-30 uppercase mb-10"
          aria-label="Cairn 브랜드 매니페스토"
        >
          Manifesto
        </p>

        {/* 매니페스토 본문 — KoPub 바탕체(serif), font-regular(400)
            단락 구조: 선언(1) + 믿음 3행 + 선언(2) + 결론 2행 + 클로징 */}
        <blockquote
          className="font-serif text-[17px] leading-[1.9] text-stone-10"
          lang="ko"
        >
          {/* 선언 */}
          <p className="font-medium text-amber-30">{MANIFESTO_PARAGRAPHS[0]}</p>

          {/* 믿음 3행 */}
          <div className="mt-5 space-y-1.5 text-stone-30">
            <p>{MANIFESTO_PARAGRAPHS[1]}</p>
            <p>{MANIFESTO_PARAGRAPHS[2]}</p>
            <p>{MANIFESTO_PARAGRAPHS[3]}</p>
          </div>

          {/* 전환 선언 */}
          <div className="mt-6 space-y-1">
            <p className="font-medium text-stone-10">{MANIFESTO_PARAGRAPHS[4]}</p>
            <p className="font-medium text-stone-10">{MANIFESTO_PARAGRAPHS[5]}</p>
            <p className="text-stone-30">{MANIFESTO_PARAGRAPHS[6]}</p>
          </div>

          {/* 클로징 — amber 강조 */}
          <p className="mt-6 font-medium text-amber-30">{MANIFESTO_PARAGRAPHS[7]}</p>
        </blockquote>

        <p className="mt-10 text-[13px] text-stone-30 font-medium tracking-[0.04em]">
          — Cairn
        </p>

      </div>
    </section>
  );
}
