import { PrototypePlaceholder } from "@/components/ui-prototype/PrototypePlaceholder";

export default function GuardianCommunityPrototypePage() {
  return (
    <PrototypePlaceholder
      title="커뮤니티"
      summary="자조모임 탐색 · 게시판 · 선배 보호자 연결 IA 목업."
      sections={[
        {
          heading: "탐색",
          lines: ["지역·관심사 필터 UI 자리", "모임 카드 리스트 더미"],
        },
        {
          heading: "유료 게이트",
          lines: ["모임 개설 CTA — 동작 없음"],
        },
      ]}
    />
  );
}
