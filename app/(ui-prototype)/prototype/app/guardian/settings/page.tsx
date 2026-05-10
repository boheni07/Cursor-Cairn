import { PrototypePlaceholder } from "@/components/ui-prototype/PrototypePlaceholder";

export default function GuardianSettingsPrototypePage() {
  return (
    <PrototypePlaceholder
      title="설정"
      summary="프로필, 권한 위임, 알림, QR 응급카드, 동의, 구독 등 IA § 설정 트리 목업."
      sections={[
        {
          heading: "리스트 그룹",
          lines: ["iOS 스타일 설정 행", "토글·화살표만 배치, 상태 저장 없음"],
        },
        {
          heading: "민감 항목",
          lines: ["AI 학습 동의 · 사전 제승인 — 카피 확정 전 블록 자리"],
        },
      ]}
    />
  );
}
