// Design Ref: §4.2 HeroSection (S-01) — 2컬럼 레이아웃, LCP 최적화
// Plan SC: SC-03 LCP ≤ 2.5s — next/image priority
// Plan SC: SC-04 CTA 클릭률 5%+ — Primary/Secondary CTA 명확한 계층
// LQ-01: Hero 이미지 임시 SVG 일러스트 (촬영 브리프 — docs/Cairn BI/hero-photo-brief.md)

import Link from "next/link";

function HeroIllustration() {
  // BI §9 준수: 얼굴 없음 · 새벽 광원 · 자연 속 길 메타포 · 디바이스 자제
  // 메타포: 가까운 돌무더기(여기서 시작) → 먼 돌무더기(누군가 먼저 쌓음) → 새벽 빛(희망)
  return (
    <svg
      viewBox="0 0 600 480"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full"
      role="img"
      aria-label="새벽 안개 속 돌무더기 일러스트 — 누군가 먼저 쌓은 표식이 다음 사람의 길이 되는 Cairn 메타포"
    >
      {/* 새벽 하늘 — 따뜻한 윗 띠 (amber-10) */}
      <rect x="0" y="0" width="600" height="200" fill="#FBF1DD" />
      {/* 안개 영역 — misty-cream */}
      <rect x="0" y="200" width="600" height="180" fill="#F5F2EB" />
      {/* 지평선 — 옅은 헤어라인 */}
      <line x1="0" y1="295" x2="600" y2="295" stroke="#C8CDC9" strokeWidth="0.5" opacity="0.6" />

      {/* 새벽 빛 — 한 줄기 (오른쪽 위에서) */}
      <ellipse cx="480" cy="80" rx="100" ry="40" fill="#E5C485" opacity="0.35" />
      <ellipse cx="480" cy="80" rx="55" ry="22" fill="#E5C485" opacity="0.5" />

      {/* 땅 / 흙길 — 부드러운 stone-10 띠 */}
      <rect x="0" y="380" width="600" height="100" fill="#EEF0EE" />
      <path d="M 0 380 Q 300 372 600 380" stroke="#C8CDC9" strokeWidth="0.5" fill="none" opacity="0.7" />

      {/* 먼 돌무더기 — 누군가 먼저 쌓은 표식 (왼쪽 멀리, 안개 속) */}
      <g opacity="0.45">
        <ellipse cx="105" cy="380" rx="24" ry="3" fill="#5B6660" />
        <ellipse cx="105" cy="372" rx="18" ry="4" fill="#5B6660" />
        <ellipse cx="105" cy="362" rx="13" ry="3.5" fill="#3F4744" />
        <ellipse cx="105" cy="354" rx="9" ry="3" fill="#5B6660" />
      </g>

      {/* 더 먼 돌무더기 — 또 다른 표식 (오른쪽 더 멀리) */}
      <g opacity="0.28">
        <ellipse cx="495" cy="385" rx="18" ry="2.5" fill="#5B6660" />
        <ellipse cx="495" cy="378" rx="12" ry="3" fill="#3F4744" />
        <ellipse cx="495" cy="372" rx="8" ry="2.5" fill="#5B6660" />
      </g>

      {/* 메인 돌무더기 — 우리가 쌓는 표식 (중앙, 전경) */}
      {/* 바닥 그림자 효과 (BI shadow 금지 — 그림자 아닌 옅은 띠로 처리) */}
      <ellipse cx="300" cy="423" rx="95" ry="9" fill="#C8CDC9" opacity="0.5" />

      {/* 돌 1 — 바닥 (가장 큰) */}
      <ellipse cx="296" cy="408" rx="78" ry="16" fill="#3F4744" />
      {/* 돌 2 */}
      <ellipse cx="304" cy="382" rx="62" ry="14" fill="#5B6660" />
      {/* 돌 3 */}
      <ellipse cx="298" cy="358" rx="50" ry="13" fill="#3F4744" />
      {/* 돌 4 */}
      <ellipse cx="302" cy="335" rx="40" ry="12" fill="#5B6660" />
      {/* 돌 5 */}
      <ellipse cx="298" cy="313" rx="30" ry="10" fill="#3F4744" />
      {/* 돌 6 — 꼭대기 직전 */}
      <ellipse cx="302" cy="293" rx="22" ry="8" fill="#5B6660" />
      {/* 꼭대기 돌 — Lantern Amber (브랜드 시그널) */}
      <ellipse cx="300" cy="277" rx="15" ry="7" fill="#C4923D" />
      {/* 꼭대기 빛 반사 — 작은 amber-30 점 */}
      <ellipse cx="296" cy="274" rx="4" ry="2" fill="#E5C485" opacity="0.85" />

      {/* 작은 떠 있는 돌 — 다음 돌이 놓이는 순간 (제스처 암시) */}
      <ellipse cx="300" cy="245" rx="11" ry="5" fill="#5B6660" opacity="0.65" />
      {/* 옅은 점선 — 돌이 움직인 흔적 (선 3개) */}
      <line x1="300" y1="232" x2="300" y2="228" stroke="#5B6660" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      <line x1="300" y1="222" x2="300" y2="218" stroke="#5B6660" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
      <line x1="300" y1="212" x2="300" y2="208" stroke="#5B6660" strokeWidth="1" strokeLinecap="round" opacity="0.2" />
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-cream pt-12 pb-24 lg:py-28 lg:min-h-[80vh] lg:flex lg:items-center"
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
              className="text-[40px] sm:text-[48px] font-medium text-ink leading-[1.2] tracking-[-0.02em]"
            >
              한 사람이 남긴 돌이,
              <br className="hidden sm:block" />
              {" "}다음 사람의 길이 됩니다.
            </h1>

            <p className="mt-6 text-[18px] text-stone-gray leading-[1.7] max-w-md">
              우리 가족의 생애주기를 함께 걷는 디지털 길잡이.
              기록하고, 연결하고, 앞길을 밝힙니다.
            </p>

            {/* CTA 버튼 — Primary: Lantern Amber, Secondary: 아웃라인 */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center px-6 py-3 rounded-lg bg-lantern-amber text-ink text-[15px] font-medium hover:opacity-90 transition-opacity duration-[240ms]"
              >
                시작하기 — 무료로 첫 돌 쌓기
              </Link>
              <a
                href="#features"
                className="inline-flex items-center px-6 py-3 rounded-lg border border-stone-30 text-ink text-[15px] font-medium hover:border-stone-gray transition-colors duration-[240ms]"
              >
                서비스 소개 보기
              </a>
            </div>

            {/* 사회적 증거 — 작은 점 + 호흡감 있는 카피 */}
            <div className="mt-10 flex items-center gap-3 text-stone-gray">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-lantern-amber animate-pulse" aria-hidden="true" />
              <p className="text-caption">
                지금{" "}
                <span className="font-medium text-ink">1,204 가족</span>
                {" "}이 함께 걷고 있습니다
              </p>
            </div>
          </div>

          {/* 이미지 — 손·발걸음, 새벽 광원 (BI §9) */}
          {/* LQ-01 임시 SVG 일러스트. 촬영 후 next/image로 교체 — docs/Cairn BI/hero-photo-brief.md 참조 */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[480px] rounded-2xl overflow-hidden bg-amber-10/40 border border-stone-30/40">
            <HeroIllustration />
            {/* 캡션 — 임시 안내 (촬영 후 제거) */}
            <p className="absolute bottom-3 right-4 text-[11px] text-stone-gray italic" aria-hidden="true">
              임시 일러스트 · 촬영 후 교체
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
