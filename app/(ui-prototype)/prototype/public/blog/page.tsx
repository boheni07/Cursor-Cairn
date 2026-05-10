import { PrototypePlaceholder } from "@/components/ui-prototype/PrototypePlaceholder";

export default function BlogPrototypePage() {
  return (
    <PrototypePlaceholder
      title="스토리 · 리서치 · 소식"
      summary="IA `/blog` — 카드 리스트 + 카테고리 필터 UI 자리."
      sections={[
        {
          heading: "목록",
          lines: ["썸네일 플레이스홀더", "제목·요약·날짜·더 읽기 링크(#)", "페이지네이션 자리"],
        },
        {
          heading: "CMS 연동",
          lines: ["실제 글 데이터는 연결하지 않음"],
        },
      ]}
    />
  );
}
