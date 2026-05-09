"use client";

// Design Ref: §4.5 AudienceTabSection (S-04) — 'use client' 탭 전환
// WCAG: role="tablist" + role="tab" + aria-selected + 키보드 방향키

import { useState } from "react";
import { AUDIENCE_COPY, type AudienceKey } from "@/constants/landing";
import Link from "next/link";

const AUDIENCE_KEYS: AudienceKey[] = [
  "guardian",
  "person",
  "professional",
  "support-worker",
];

export default function AudienceTabSection() {
  const [active, setActive] = useState<AudienceKey>("guardian");

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % AUDIENCE_KEYS.length;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + AUDIENCE_KEYS.length) % AUDIENCE_KEYS.length;
    else return;

    e.preventDefault();
    const next = AUDIENCE_KEYS[nextIndex];
    setActive(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  const copy = AUDIENCE_COPY[active];

  return (
    <section
      aria-labelledby="audience-heading"
      className="py-24 bg-cream"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <div className="max-w-xl mb-10">
          <p className="text-caption font-medium tracking-[0.08em] text-stone-gray uppercase mb-3">
            대상별 소개
          </p>
          <h2
            id="audience-heading"
            className="text-[28px] sm:text-h1 font-medium text-ink leading-[1.3]"
          >
            Cairn은 당신의 여정을 압니다.
          </h2>
        </div>

        {/* 탭 리스트 + 키보드 nav 시각 힌트 (최OO 권장) */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-3">
          <div
            role="tablist"
            aria-label="대상별 소개 탭"
            className="flex gap-1 p-1 bg-stone-10 rounded-lg w-fit flex-wrap sm:flex-nowrap"
          >
          {AUDIENCE_KEYS.map((key, index) => (
            <button
              key={key}
              id={`tab-${key}`}
              role="tab"
              aria-selected={active === key}
              aria-controls={`panel-${key}`}
              tabIndex={active === key ? 0 : -1}
              onClick={() => setActive(key)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={[
                "px-4 py-2 rounded-md text-[14px] font-medium transition-all duration-240",
                active === key
                  ? "bg-cream text-ink border border-stone-30"
                  : "text-stone-gray hover:text-ink",
              ].join(" ")}
            >
              {AUDIENCE_COPY[key].label}
            </button>
          ))}
          </div>

          {/* 키보드 nav 힌트 (최OO 인지/접근성 권장) */}
          <p className="text-[12px] text-stone-gray hidden sm:block" aria-hidden="true">
            <kbd className="px-1.5 py-0.5 text-[11px] font-medium bg-stone-10 border border-stone-30 rounded">←</kbd>
            {" "}
            <kbd className="px-1.5 py-0.5 text-[11px] font-medium bg-stone-10 border border-stone-30 rounded">→</kbd>
            <span className="ml-1.5">키로 전환</span>
          </p>
        </div>
        <div className="mb-10" aria-hidden="true" />

        {/* 탭 패널 */}
        {AUDIENCE_KEYS.map((key) => (
          <div
            key={key}
            id={`panel-${key}`}
            role="tabpanel"
            aria-labelledby={`tab-${key}`}
            hidden={active !== key}
            tabIndex={0}
          >
            {active === key && (
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

                {/* 카피 블록 */}
                <div>
                  <blockquote className="text-[22px] sm:text-h2 font-medium text-ink leading-[1.4] mb-5 not-italic">
                    {copy.headline}
                  </blockquote>
                  <p className="text-body text-stone-gray leading-6.5 mb-8">
                    {copy.description}
                  </p>
                  <Link
                    href="/signup"
                    className="inline-flex items-center px-5 py-2.5 rounded-lg bg-lantern-amber text-ink text-[14px] font-medium hover:opacity-90 transition-opacity duration-240"
                  >
                    {copy.cta}
                  </Link>
                </div>

                {/* 인터뷰 카드 — 사회적 증거 (A-2: 김미영 피드백 반영 가명 라벨) */}
                <figure className="p-6 bg-stone-10 border border-stone-30 rounded-xl">
                  <blockquote className="text-body-l font-medium text-ink leading-[28px] mb-5">
                    &ldquo;{copy.testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    {/* 아바타 플레이스홀더 */}
                    <div
                      className="w-9 h-9 rounded-full bg-stone-30 flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <span className="text-caption font-medium text-stone-gray">
                        {copy.testimonial.name[0]}
                      </span>
                    </div>
                    <div>
                      <p className="text-[14px] font-medium text-ink">
                        {copy.testimonial.name}
                      </p>
                      <p className="text-[12px] text-stone-gray">
                        {AUDIENCE_COPY[key].label} · {copy.testimonial.age}세
                      </p>
                    </div>
                  </figcaption>
                  <p className="mt-4 text-[11px] text-stone-gray italic" aria-label="인터뷰 출처 안내">
                    * 베타 참여 가족 인터뷰 — 개인정보 보호를 위해 가명 처리
                  </p>
                </figure>

              </div>
            )}
          </div>
        ))}

      </div>
    </section>
  );
}
