import { PrototypePlaceholder } from "@/components/ui-prototype/PrototypePlaceholder";

export default function AccessibilityPrototypePage() {
  return (
    <PrototypePlaceholder
      title="접근성 안내"
      summary="IA `/accessibility` — WCAG 준수 범위, 키보드·스크린리더 안내, 문의 채널 블록 목업."
      sections={[
        {
          heading: "콘텐츠 블록",
          lines: ["준수 기준 요약", "알려진 제한 사항", "피드백 경로"],
        },
        {
          heading: "참고",
          lines: ["푸터 링크와 동일 주제 — 카피는 법무·컴플라이언스와 정합 예정"],
        },
      ]}
    />
  );
}
