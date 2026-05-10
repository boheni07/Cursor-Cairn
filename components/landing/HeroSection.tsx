// Design Ref: §4.2 HeroSection (S-01) — 2컬럼 레이아웃, LCP 최적화
// Plan SC: SC-03 LCP ≤ 2.5s — 인라인 SVG (외부 도메인 의존 제거, LCP ≤ 0.5s 보장)
// Plan SC: SC-04 CTA 클릭률 5%+ — Primary/Secondary CTA 명확한 계층
// LQ-01: 인라인 SVG illustration — 실사진 준비 후 next/image 정적 자산으로 교체 예정
//   BI §9 규격: 손·발걸음 중심, 새벽 광원, 자연 속 길, 얼굴 없음
//   브리프: docs/Cairn BI/hero-photo-brief.md

import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-cream py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* 텍스트 블록 */}
          <div>
            {/* 태그라인 */}
            <p className="text-[13px] font-medium text-stone-gray tracking-[0.04em] uppercase mb-6">
              Marking the path forward.
            </p>

            {/* 헤드라인 — Display 48px, Medium 500 (BI §6) */}
            <h1
              id="hero-heading"
              className="text-[40px] sm:text-[48px] font-medium text-ink leading-[1.2] tracking-[-0.02em]"
            >
              한 사람이 남긴 돌이,
              <br className="hidden sm:block" />
              {" "}다음 사람의 길이 됩니다.
            </h1>

            <p className="mt-6 text-[18px] text-stone-gray leading-[1.7] max-w-md">
              지적장애 가족의 생애주기를 함께 걷는 디지털 동반자.
              기록하고, 연결하고, 앞길을 밝힙니다.
            </p>

            {/* CTA 버튼 — Primary: Lantern Amber, Secondary: 아웃라인 */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center px-6 py-3 rounded-lg bg-lantern-amber text-ink text-[15px] font-medium hover:opacity-90 transition-opacity duration-[240ms]"
              >
                무료로 시작하기 →
              </Link>
              <a
                href="#features"
                className="inline-flex items-center px-6 py-3 rounded-lg border border-stone-30 text-ink text-[15px] font-medium hover:border-stone-gray transition-colors duration-[240ms]"
              >
                서비스 소개 보기
              </a>
            </div>

            {/* 사회적 증거 — motion-safe 가드로 reduced-motion 사용자 배려 */}
            <div className="mt-10 flex items-center gap-3 text-stone-gray">
              <span
                aria-hidden="true"
                className="inline-block w-1.5 h-1.5 rounded-full bg-lantern-amber motion-safe:animate-pulse"
              />
              <p className="text-caption">
                <span className="font-medium text-ink">베타 모집 중</span>
                {" "}— 가장 먼저 함께 걸을 가족을 찾고 있습니다
              </p>
            </div>
          </div>

          {/* 이미지 — 인라인 SVG illustration (BI §9 톤: 손·돌·새벽 광원) */}
          {/* LQ-01: 실사진 준비 후 next/image + /public/images/landing/hero.jpg 로 교체 */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[480px] rounded-2xl overflow-hidden bg-amber-10/40 border border-stone-30/40">
            <svg
              viewBox="0 0 800 600"
              role="img"
              aria-label="자연 속 길에 쌓인 돌무더기와 새벽 등불 — 다음 사람을 위한 표식"
              className="w-full h-full"
              preserveAspectRatio="xMidYMid slice"
            >
              {/* 새벽 안개 그라데이션 대신 단계적 ellipse로 안개 표현 */}
              <rect width="800" height="600" fill="#FBF1DD" />
              <ellipse cx="400" cy="120" rx="500" ry="80" fill="#EFE7D5" opacity="0.7" />
              <ellipse cx="400" cy="200" rx="450" ry="60" fill="#E8DCC2" opacity="0.5" />

              {/* 멀리 산 실루엣 (옅은 stone) */}
              <path d="M 0 380 L 120 320 L 240 360 L 380 280 L 520 340 L 660 290 L 800 360 L 800 600 L 0 600 Z" fill="#C8CDC9" opacity="0.6" />
              <path d="M 0 440 L 160 400 L 320 430 L 480 380 L 640 420 L 800 400 L 800 600 L 0 600 Z" fill="#5B6660" opacity="0.5" />

              {/* 길 (흙길 곡선) */}
              <path d="M 200 600 Q 380 500 400 460 T 600 380" stroke="#5B6660" strokeWidth="3" fill="none" strokeDasharray="2 6" opacity="0.4" />

              {/* 돌무더기 (cairn) — 비대칭 ±4/±6 (BI §3 마크 규칙) */}
              <ellipse cx="500" cy="450" rx="80" ry="14" fill="#3F4744" opacity="0.85" />
              <ellipse cx="498" cy="412" rx="62" ry="13" fill="#5B6660" opacity="0.95" />
              <ellipse cx="504" cy="378" rx="48" ry="12" fill="#3F4744" />
              <ellipse cx="500" cy="348" rx="34" ry="10" fill="#5B6660" />
              <ellipse cx="502" cy="322" rx="22" ry="8" fill="#3F4744" />

              {/* 등불 점 (Lantern Amber) — BI 마크의 핵심 은유 */}
              <circle cx="500" cy="296" r="11" fill="#C4923D" />
              <circle cx="500" cy="296" r="20" fill="#C4923D" opacity="0.18" />

              {/* 손 (BI §9: 얼굴 없는, 돌을 얹는 순간) */}
              <path d="M 540 290 Q 555 270 580 268 L 590 290 Q 580 295 568 296 Q 552 297 540 290 Z" fill="#5B6660" opacity="0.65" />
              <path d="M 555 270 L 552 252 Q 558 250 562 254 L 564 270 Z" fill="#5B6660" opacity="0.55" />

              {/* 작은 빛 입자 (motion 최소화) */}
              <circle cx="120" cy="180" r="2" fill="#E5C485" opacity="0.6" />
              <circle cx="660" cy="220" r="2" fill="#E5C485" opacity="0.5" />
              <circle cx="280" cy="100" r="1.5" fill="#E5C485" opacity="0.7" />
            </svg>
          </div>

        </div>
      </div>
    </section>
  );
}
