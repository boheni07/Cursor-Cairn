// Design Ref: §4.7 PricingSection — PricingCard
// featured(개인 유료): lantern-amber border 강조

import Link from "next/link";
import type { PRICING } from "@/constants/landing";

type PlanKey = keyof typeof PRICING;
type Plan = (typeof PRICING)[PlanKey];

interface PricingCardProps {
  plan: Plan;
  planKey: PlanKey;
}

export default function PricingCard({ plan, planKey }: PricingCardProps) {
  const href = planKey === "institution" ? "/contact" : "/signup";

  return (
    <article
      className={[
        "flex flex-col p-6 rounded-xl border",
        plan.featured
          ? "border-lantern-amber bg-cream shadow-none relative"
          : "border-stone-10 bg-cream",
      ].join(" ")}
      aria-label={`${plan.name} 플랜 — ${plan.price}${plan.priceDetail}`}
    >
      {/* 추천 뱃지 — 모바일 좁은 카드에서도 잘리지 않도록 right-4로 변경 (박OO) */}
      {plan.featured && (
        <span className="absolute -top-3 right-4 px-3 py-1 text-[11px] font-medium bg-lantern-amber text-ink rounded-full tracking-[0.04em] whitespace-nowrap">
          추천
        </span>
      )}

      {/* 플랜명 */}
      <p className="text-[13px] font-medium tracking-[0.04em] text-stone-gray uppercase mb-4">
        {plan.name}
      </p>

      {/* 가격 — 단위/부연을 시각적으로 분리 (사용자 피드백) */}
      <div className="mb-6">
        <div className="flex items-baseline gap-1.5">
          <span className="text-[32px] font-medium text-ink leading-none tracking-[-0.02em]">
            {plan.price}
          </span>
          <span className="text-[14px] text-stone-gray">
            {plan.priceDetail}
          </span>
        </div>
        {"priceNote" in plan && plan.priceNote && (
          <p className="mt-2 text-[13px] text-stone-gray leading-[1.5]">
            {plan.priceNote}
          </p>
        )}
      </div>

      {/* 기능 목록 */}
      <ul className="flex flex-col gap-3 mb-8 flex-1" aria-label={`${plan.name} 플랜 기능`}>
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-[15px] text-stone-gray leading-[1.6]">
            {/* 체크 마크 — stone-gray (BI: Lantern Amber 본문 금지) */}
            <svg className="w-4 h-4 mt-0.5 shrink-0 text-stone-gray" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8l3.5 3.5 6.5-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link
        href={href}
        className={[
          "w-full text-center py-3 rounded-lg text-[15px] font-medium transition-opacity duration-[240ms]",
          plan.featured
            ? "bg-lantern-amber text-ink hover:opacity-90"
            : "border border-stone-30 text-ink hover:border-stone-gray",
        ].join(" ")}
      >
        {plan.cta}
      </Link>
    </article>
  );
}
