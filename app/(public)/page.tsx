// Design Ref: §1.3 렌더링 전략 — SSG (정적 생성)
// Plan SC: SC-01 Lighthouse 90+ · SC-03 LCP ≤ 2.5s

import type { Metadata } from "next";
import HeroSection from "@/components/landing/HeroSection";
import BrandStorySection from "@/components/landing/BrandStorySection";
import FourStonesSection from "@/components/landing/FourStonesSection";
import AudienceTabSection from "@/components/landing/AudienceTabSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import PricingSection from "@/components/landing/PricingSection";
import PartnersSection from "@/components/landing/PartnersSection";
import ManifestoSection from "@/components/landing/ManifestoSection";

export const metadata: Metadata = {
  title: "Cairn · 다음 사람을 위한 길잡이",
  description:
    "지적장애 가족의 생애주기를 함께 걷는 디지털 길잡이. 통합 기록, AI 복지 매칭, 커뮤니티, QR 응급카드.",
};

export default function HomePage() {
  return (
    <>
      {/* S-01: Hero */}
      <HeroSection />

      {/* S-02: Cairn 소개 */}
      <BrandStorySection />

      {/* S-03: 4 Stones */}
      <FourStonesSection />

      {/* S-04: 대상별 소개 탭 */}
      <AudienceTabSection />

      {/* S-05: 핵심 기능 소개 */}
      <FeaturesSection />

      {/* S-06: 요금제 */}
      <PricingSection />

      {/* S-07: 파트너십 */}
      <PartnersSection />

      {/* S-08: 매니페스토 */}
      <ManifestoSection />
    </>
  );
}
