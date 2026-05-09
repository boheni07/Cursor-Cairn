// Design Ref: §4.6 FeaturesSection (S-05) — 4개 기능 카드 2×2

import { FEATURES } from "@/constants/landing";
import FeatureCard from "@/components/landing/ui/FeatureCard";

export default function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="py-24 bg-stone-10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <div className="max-w-xl mb-12">
          <p className="text-[12px] font-medium tracking-[0.08em] text-stone-gray uppercase mb-3 inline-flex items-center gap-2.5 before:content-[''] before:block before:w-6 before:h-px before:bg-lantern-amber">
            핵심 기능
          </p>
          <h2
            id="features-heading"
            className="text-[28px] sm:text-[32px] font-medium text-ink leading-[1.3]"
          >
            한 곳에서, 생애 전체를
          </h2>
          <p className="mt-4 text-body text-stone-gray leading-[1.7]">
            영유아기부터 성인기까지, Cairn 하나로 이어집니다.
          </p>
        </div>

        <ul
          className="grid sm:grid-cols-2 gap-4 sm:gap-6"
          role="list"
          aria-label="Cairn 핵심 기능 목록"
        >
          {FEATURES.map((feature) => (
            <li key={feature.id} role="listitem">
              <FeatureCard feature={feature} />
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
