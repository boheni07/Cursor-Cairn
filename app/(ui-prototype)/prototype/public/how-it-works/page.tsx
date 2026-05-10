import { PrototypePlaceholder } from "@/components/ui-prototype/PrototypePlaceholder";

export default function HowItWorksPrototypePage() {
  return (
    <PrototypePlaceholder
      title="이런 분께 도움이 됩니다"
      summary="platform-ia.md §1.2 `/how-it-works` — 보호자·당사자·전문가·활동지원사 탭/앵커 구조를 화면으로 옮기기 전 정보 위계 목업입니다."
      sections={[
        {
          heading: "보호자",
          lines: [
            "헤드라인·서브카피·증언 카드 영역",
            "CTA: 지금 시작하기 (비활성)",
          ],
        },
        {
          heading: "당사자 · 전문가 · 활동지원사",
          lines: ["탭 또는 서브 네비로 전환하는 레이아웃 자리", "실제 카피는 IA 및 AUDIENCE_COPY와 추후 정합"],
        },
      ]}
    />
  );
}
