// Design Ref: §4.4 FourStonesSection (S-03) — 4개 카드 그리드
// 배경: stone-10 (BI §5 Misty Cream/Stone Gray 비율 60/30% 준수)

import { FOUR_STONES } from "@/constants/landing";
import StoneCard from "@/components/landing/ui/StoneCard";

export default function FourStonesSection() {
  return (
    <section
      aria-labelledby="four-stones-heading"
      className="py-24 bg-stone-10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* 섹션 헤더 — 60% 여백 원칙 준수 */}
        <div className="max-w-xl mb-12">
          <p className="text-[12px] font-medium tracking-[0.08em] text-stone-gray uppercase mb-3">
            4 Stones
          </p>
          <h2
            id="four-stones-heading"
            className="text-[28px] sm:text-[32px] font-medium text-slate-charcoal leading-[1.3]"
          >
            Cairn을 지탱하는 네 개의 돌
          </h2>
          <p className="mt-3 text-[15px] text-stone-gray leading-[26px]">
            신뢰·연속성·연대·자기결정. 이 네 가지가 Cairn의 기초입니다.
          </p>
        </div>

        {/* 카드 그리드 — desktop 4열, tablet 2열, mobile 1열 */}
        <ul
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          role="list"
          aria-label="Cairn 핵심 가치 4 Stones"
        >
          {FOUR_STONES.map((stone) => (
            <li key={stone.id} role="listitem">
              <StoneCard stone={stone} />
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
