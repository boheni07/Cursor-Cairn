import { PrototypePlaceholder } from "@/components/ui-prototype/PrototypePlaceholder";

export default function GuardianRecordPrototypePage() {
  return (
    <PrototypePlaceholder
      title="기록 (Life-Log)"
      summary="IA 보호자 탭 «기록» — 타임라인, 행동 일지, 복약, 의료, 기분, IEP, 가져오기/내보내기 목차 자리."
      sections={[
        {
          heading: "목차 네비",
          lines: ["세로 리스트 또는 아코디언", "각 항목 클릭 시 상세 화면은 미구현"],
        },
        {
          heading: "오프라인 표시줄",
          lines: ["MOD-08 자리 — 네트워크 상태 배너 목업"],
        },
      ]}
    />
  );
}
