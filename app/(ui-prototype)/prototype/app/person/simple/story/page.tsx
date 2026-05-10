import { PrototypePlaceholder } from "@/components/ui-prototype/PrototypePlaceholder";

export default function PersonStoryPrototypePage() {
  return (
    <PrototypePlaceholder
      title="기록 보기 (My Story)"
      summary="기분 달력 · 활동 타임라인 · 보호자가 공유한 기록 보기 자리."
      sections={[
        {
          heading: "달력",
          lines: ["월별 이모지 그리드 플레이스홀더"],
        },
        {
          heading: "타임라인",
          lines: ["카드 리스트 더미"],
        },
      ]}
    />
  );
}
