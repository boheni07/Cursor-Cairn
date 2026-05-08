// Design Ref: §4.8 ManifestoSection (S-08)
// 배경: stone-70, 텍스트: stone-10, 폰트: serif (KoPub 바탕체) — 유일 적용

import { MANIFESTO } from "@/constants/landing";

export default function ManifestoSection() {
  const lines = MANIFESTO.split("\n");

  return (
    <section
      aria-labelledby="manifesto-heading"
      className="py-24 bg-stone-70"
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

        {/* 매니페스토 본문 — KoPub 바탕체(serif), font-regular(400) */}
        <blockquote
          className="font-serif text-[17px] leading-[36px] text-stone-10"
          lang="ko"
        >
          {lines.map((line, i) =>
            line === "" ? (
              // 빈 줄 = 문단 간격
              <br key={i} />
            ) : (
              <p key={i}>{line}</p>
            )
          )}
        </blockquote>

        <p className="mt-10 text-[13px] text-stone-30 font-medium tracking-[0.04em]">
          — Cairn
        </p>

      </div>
    </section>
  );
}
