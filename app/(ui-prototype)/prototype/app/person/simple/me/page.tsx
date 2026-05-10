import { PrototypePlaceholder } from "@/components/ui-prototype/PrototypePlaceholder";

export default function PersonMePrototypePage() {
  return (
    <PrototypePlaceholder
      title="나"
      summary="계정·알림·화면 크기·도움말 등 단순 설정 리스트 자리 (Simple UI)."
      sections={[
        {
          heading: "프로필",
          lines: ["아바타 더미", "이름 표시"],
        },
        {
          heading: "설정 행",
          lines: ["큰 글씨", "음성 안내", "로그아웃 버튼(동작 없음)"],
        },
      ]}
    />
  );
}
