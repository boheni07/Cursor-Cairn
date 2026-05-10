import { PrototypePlaceholder } from "@/components/ui-prototype/PrototypePlaceholder";

export default function GuardianWelfarePrototypePage() {
  return (
    <PrototypePlaceholder
      title="복지 (Welfare Match)"
      summary="급여 추천 카드, 프로그램 찾기, 캘린더, 로드맵 등 IA § C존 목업."
      sections={[
        {
          heading: "추천 카드",
          lines: ["D-Day 강조", "체크리스트·링크 자리", "AI 면책 문구 블록"],
        },
        {
          heading: "지도/리스트",
          lines: ["정원 현황·freshness 배지는 더미 텍스트"],
        },
      ]}
    />
  );
}
