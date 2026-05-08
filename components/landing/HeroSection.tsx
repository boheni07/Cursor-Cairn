// Design Ref: §4.2 HeroSection (S-01) — 2컬럼 레이아웃, LCP 최적화
// Plan SC: SC-03 LCP ≤ 2.5s — next/image priority
// Plan SC: SC-04 CTA 클릭률 5%+ — Primary/Secondary CTA 명확한 계층

import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-misty-cream pt-8 pb-24 lg:min-h-[calc(100vh-4rem)] lg:flex lg:items-center"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* 텍스트 블록 */}
          <div>
            {/* 태그라인 */}
            <p className="text-[13px] font-medium text-stone-gray tracking-[0.04em] uppercase mb-6">
              Marking the path forward.
            </p>

            {/* 헤드라인 — Display 48px, Medium 500 (BI §6) */}
            <h1
              id="hero-heading"
              className="text-[40px] sm:text-[48px] font-medium text-slate-charcoal leading-[1.15] tracking-[-0.02em]"
            >
              한 사람이 남긴 돌이,
              <br />
              다음 사람의 길이 됩니다.
            </h1>

            <p className="mt-6 text-[17px] text-stone-gray leading-[28px]">
              지적장애 가족의 생애주기를 함께 걷는 디지털 길잡이.
              <br />
              기록하고, 연결하고, 앞길을 밝힙니다.
            </p>

            {/* CTA 버튼 — Primary: Lantern Amber, Secondary: 아웃라인 */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center px-6 py-3 rounded-lg bg-lantern-amber text-slate-charcoal text-[15px] font-medium hover:opacity-90 transition-opacity duration-[240ms]"
              >
                시작하기 — 무료로 첫 돌 쌓기
              </Link>
              <a
                href="#features"
                className="inline-flex items-center px-6 py-3 rounded-lg border border-stone-30 text-slate-charcoal text-[15px] font-medium hover:border-stone-gray transition-colors duration-[240ms]"
              >
                서비스 소개 보기
              </a>
            </div>

            {/* 사회적 증거 */}
            <p className="mt-8 text-[13px] text-stone-gray">
              현재{" "}
              <span className="font-medium text-slate-charcoal">
                1,204가족
              </span>
              이 함께 걷고 있습니다.
            </p>
          </div>

          {/* 이미지 — 손·발걸음, 새벽 광원 (BI §9) */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[480px] rounded-2xl overflow-hidden bg-stone-10">
            {/* 실제 촬영 이미지로 교체 필요 (LQ-01) — 현재 플레이스홀더 */}
            {/* 이미지 미확보 시 플레이스홀더 — 실제 이미지로 덮힘 (LQ-01). aria-hidden: 사용자에게 의미 없는 시각 요소 */}
            <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-stone-30">
              <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" strokeWidth={1} stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              <p className="text-[13px] text-stone-70">Hero 이미지 — 촬영 의뢰 예정 (LQ-01)</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
