// Design Ref: §4.7 PricingSection (S-06) — 3열 플랜 카드
// 중간(개인 유료)을 lantern-amber border로 시각 강조

import { PRICING } from "@/constants/landing";
import PricingCard from "@/components/landing/ui/PricingCard";

type PlanKey = keyof typeof PRICING;

export default function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="py-24 bg-misty-cream"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <div className="max-w-xl mb-12 mx-auto text-center">
          <p className="text-[12px] font-medium tracking-[0.08em] text-stone-gray uppercase mb-3">
            요금제
          </p>
          <h2
            id="pricing-heading"
            className="text-[28px] sm:text-[32px] font-medium text-slate-charcoal leading-[1.3]"
          >
            당신의 여정에 맞게
          </h2>
          <p className="mt-3 text-[15px] text-stone-gray">
            14일 무료 체험, 언제든지 취소 가능.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {(Object.entries(PRICING) as [PlanKey, (typeof PRICING)[PlanKey]][]).map(
            ([key, plan]) => (
              <PricingCard key={key} planKey={key} plan={plan} />
            )
          )}
        </div>

        <p className="mt-8 text-center text-[13px] text-stone-gray">
          복지관·특수학교 단체 이용은{" "}
          <a
            href="/contact"
            className="font-medium text-slate-charcoal underline underline-offset-2 hover:text-stone-gray transition-colors duration-[240ms]"
          >
            기관 플랜
          </a>
          을 확인하세요.
        </p>

      </div>
    </section>
  );
}
