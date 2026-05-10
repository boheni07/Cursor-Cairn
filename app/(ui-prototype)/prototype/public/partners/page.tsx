import { PrototypePlaceholder } from "@/components/ui-prototype/PrototypePlaceholder";

export default function PartnersPrototypePage() {
  return (
    <PrototypePlaceholder
      title="파트너십"
      summary="IA `/partners` — 복지기관·특수학교 / 지자체·정부 블록과 파일럿·문의 CTA 자리."
      sections={[
        {
          heading: "B2B / B2G",
          lines: ["기관용 카드 2열", "정책 연계·익명 통계 등 불릿 목업"],
        },
        {
          heading: "CTA",
          lines: ["파트너십 문의하기", "파일럿 신청하기 — 클릭 시 동작 없음"],
        },
      ]}
    />
  );
}
