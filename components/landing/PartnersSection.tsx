// Design Ref: §2 파일 구조 — S-07 파트너십 섹션
// B2B(복지기관·특수학교) + B2G(지자체) 소개 + CTA

import Link from "next/link";

const PARTNER_TYPES = [
  {
    type: "B2B",
    category: "복지기관 · 특수학교",
    headline: "기관 전체를 위한 통합 관리",
    description:
      "이용인 프로파일, IEP 공동 작성, 케이스 기록을 한 플랫폼에서. 사회복지사·특수교사·치료사가 함께 사용하는 기관 전용 워크스페이스.",
    cta: "파일럿 신청하기",
    href: "/contact",
  },
  {
    type: "B2G",
    category: "지자체 · 공공기관",
    headline: "공공 데이터와 연계된 복지 전달 체계",
    description:
      "장애인 복지 급여 연계, 전환기 지원 데이터 모니터링, 지역 내 서비스 접근성 분석. 정책 근거를 만드는 데이터 파트너십.",
    cta: "파트너십 문의",
    href: "/contact",
  },
] as const;

export default function PartnersSection() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="py-24 bg-stone-10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <div className="max-w-xl mb-12">
          <p className="text-[12px] font-medium tracking-[0.08em] text-stone-gray uppercase mb-3">
            파트너십
          </p>
          <h2
            id="partners-heading"
            className="text-[28px] sm:text-[32px] font-medium text-slate-charcoal leading-[1.3]"
          >
            함께 길을 만드는 파트너
          </h2>
          <p className="mt-3 text-[15px] text-stone-gray leading-[26px]">
            어떤 가족도 혼자 걷지 않는 길 — B2B · B2G 도입 안내
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PARTNER_TYPES.map((partner) => (
            <article
              key={partner.type}
              className="flex flex-col p-8 bg-misty-cream border border-stone-30 rounded-xl"
              aria-label={`${partner.category} 파트너십`}
            >
              <span className="text-[11px] font-medium tracking-[0.06em] text-stone-gray uppercase mb-4">
                {partner.type} · {partner.category}
              </span>
              <h3 className="text-[20px] font-medium text-slate-charcoal mb-3 leading-[1.4]">
                {partner.headline}
              </h3>
              <p className="text-[14px] text-stone-gray leading-[24px] mb-8 flex-1">
                {partner.description}
              </p>
              <Link
                href={partner.href}
                className="inline-flex items-center self-start px-5 py-2.5 rounded-lg border border-stone-30 text-slate-charcoal text-[14px] font-medium hover:border-stone-gray transition-colors duration-[240ms]"
              >
                {partner.cta} →
              </Link>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
