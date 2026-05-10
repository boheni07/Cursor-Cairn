// Design Ref: §4.2 HeroSection (S-01) — 2컬럼 레이아웃, LCP 최적화
// Plan SC: SC-03 LCP ≤ 2.5s — next/image priority=true
// Plan SC: SC-04 CTA 클릭률 5%+ — Primary/Secondary CTA 명확한 계층
// LQ-01: 임시 placeholder (picsum.photos) — 실사진 준비 후 /public/images/landing/hero.jpg 교체
//   BI §9 규격: 손·발걸음 중심, 새벽 광원, 자연 속 길, 얼굴 없음
//   브리프: docs/Cairn BI/hero-photo-brief.md

import Image from "next/image";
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

            {/* 사회적 증거 — 작은 점 + 호흡감 있는 카피 */}
            <div className="mt-10 flex items-center gap-3 text-stone-gray">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-lantern-amber animate-pulse" aria-hidden="true" />
              <p className="text-caption">
                <span className="font-medium text-ink">300+ 베타 가족</span>
                {" "}이 함께 걷고 있습니다
              </p>
            </div>
          </div>

          {/* 이미지 — 손·발걸음, 새벽 광원 (BI §9) */}
          {/* LQ-01: picsum placeholder. 실사진 준비 후 src="/images/landing/hero.jpg" 로 교체 */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[480px] rounded-2xl overflow-hidden bg-amber-10/40 border border-stone-30/40">
            <Image
              src="https://picsum.photos/seed/cairn-trail/800/640"
              alt="자연 속 길 — 다음 사람을 위한 표식"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAADCAYAAAC09K7GAAAAGElEQVQI12NgYGBg+P//fwMDAwMDEAIAFggEAWo2C8IAAAAASUVORK5CYII="
            />
          </div>

        </div>
      </div>
    </section>
  );
}
