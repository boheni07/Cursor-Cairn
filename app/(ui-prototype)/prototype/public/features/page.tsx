import { PrototypePlaceholder } from "@/components/ui-prototype/PrototypePlaceholder";

export default function FeaturesPrototypePage() {
  return (
    <PrototypePlaceholder
      title="기능 소개"
      summary="IA `/features` — 통합 기록, AI 복지 매칭, 커뮤니티, QR 응급카드 등 카드 그리드 목업."
      sections={[
        {
          heading: "섹션 앵커",
          lines: ["#lifelog", "#matching", "#community", "#safety", "스크롤 스파이는 미구현"],
        },
        {
          heading: "카드 그리드",
          lines: ["4열 데스크톱 · 1열 모바일 자리", "아이콘 + 헤드라인 + 설명 + 더 알아보기(비활성)"],
        },
      ]}
    />
  );
}
