import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function SupportRecordPage() {
  return (
    <IaPrototypeFrame title="기록하기 (현장 기록)" backHref="/ia" kicker="A2">
      <ul className="mb-6 space-y-2 text-body text-stone-gray">
        <li>· 행동로그 빠른 입력 — 사진 + 텍스트 + 음성</li>
        <li>· 특이사항 메모</li>
        <li>· 인수인계 메모 (동의 후)</li>
      </ul>
      <div className="h-40 rounded-xl border border-dashed border-stone-30 bg-misty-cream/60" />
    </IaPrototypeFrame>
  );
}
