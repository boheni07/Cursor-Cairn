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
      className="py-20 bg-amber-10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <div className="max-w-xl mb-8 mx-auto text-center">
          <p className="text-[12px] font-medium tracking-[0.08em] text-stone-gray uppercase mb-3 inline-flex items-center gap-2.5 before:content-[''] before:block before:w-6 before:h-px before:bg-lantern-amber after:content-[''] after:block after:w-6 after:h-px after:bg-lantern-amber">
            요금제
          </p>
          <h2
            id="pricing-heading"
            className="text-[28px] sm:text-h1 font-medium text-ink leading-[1.3]"
          >
            가족의 여정에 맞는 요금제
          </h2>
          <p className="mt-4 text-body text-stone-gray leading-[1.7]">
            14일 무료 체험 · 언제든지 취소 가능 · 신용카드 불필요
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
            className="font-medium text-ink underline underline-offset-2 hover:text-stone-gray transition-colors duration-[240ms]"
          >
            기관 플랜
          </a>
          을 확인하세요.
        </p>

      </div>
    </section>
  );
}
