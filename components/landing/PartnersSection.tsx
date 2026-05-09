// Design Ref: §2 파일 구조 — S-07 파트너십 섹션
// B2B(복지기관·특수학교) + B2G(지자체) 소개 + CTA

import Link from "next/link";
import { PARTNERS } from "@/constants/landing";

export default function PartnersSection() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="py-24 bg-stone-10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <div className="max-w-xl mb-12">
          <p className="text-[12px] font-medium tracking-[0.08em] text-stone-gray uppercase mb-3 inline-flex items-center gap-2.5 before:content-[''] before:block before:w-6 before:h-px before:bg-lantern-amber">
            파트너십
          </p>
          <h2
            id="partners-heading"
            className="text-[28px] sm:text-[32px] font-medium text-ink leading-[1.3]"
          >
            함께 길을 만드는 파트너
          </h2>
          <p className="mt-4 text-body text-stone-gray leading-[1.7]">
            어떤 가족도 혼자 걷지 않는 길 — B2B · B2G 도입 안내
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PARTNERS.map((partner) => (
            <article
              key={partner.type}
              className="flex flex-col p-8 bg-cream border border-stone-30 rounded-xl transition-colors duration-240 hover:border-lantern-amber/60"
              aria-label={`${partner.category} 파트너십`}
            >
              <span className="text-[11px] font-medium tracking-[0.06em] text-stone-gray uppercase mb-4">
                {partner.type} · {partner.category}
              </span>
              <h3 className="text-[20px] font-medium text-ink mb-3 leading-[1.4]">
                {partner.headline}
              </h3>
              <p className="text-[15px] text-stone-gray leading-[1.7] mb-5">
                {partner.description}
              </p>
              {/* 연계 가능 데이터 / 핵심 약속 — A-5 정OO 피드백 */}
              <ul className="flex flex-col gap-2.5 mb-8 flex-1" aria-label={`${partner.type} 핵심 항목`}>
                {partner.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-[14px] text-stone-gray leading-[1.55]">
                    <svg className="w-4 h-4 mt-0.5 shrink-0 text-stone-gray" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8l3.5 3.5 6.5-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={partner.href}
                className="inline-flex items-center self-start px-5 py-2.5 rounded-lg border border-stone-30 text-ink text-[14px] font-medium hover:border-stone-gray transition-colors duration-240"
              >
                {partner.cta} →
              </Link>
            </article>
          ))}
        </div>

        {/* 인증 영역 — 정OO 피드백 (A-5) — Phase 5+ 취득 후 활성 */}
        <p className="mt-8 text-center text-[12px] text-stone-gray">
          개인정보 보호 — ISMS · 보건복지부 정보시스템 등록 추진 중 (Phase 5)
        </p>

      </div>
    </section>
  );
}
