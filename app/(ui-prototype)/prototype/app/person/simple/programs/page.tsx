import { PrototypePlaceholder } from "@/components/ui-prototype/PrototypePlaceholder";

export default function PersonProgramsPrototypePage() {
  return (
    <PrototypePlaceholder
      title="프로그램"
      summary="추천 프로그램 카드 · 신청 상태 배지 목업."
      sections={[
        {
          heading: "카드 리스트",
          lines: ["썸네일 영역", "제목·기간·신청 버튼(비활성)"],
        },
      ]}
    />
  );
}
