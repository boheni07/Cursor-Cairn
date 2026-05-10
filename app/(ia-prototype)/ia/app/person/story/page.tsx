import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function PersonStoryPage() {
  return (
    <IaPrototypeFrame title="기록 보기 (My Story)" backHref="/ia" kicker="IA §3.2">
      <ul className="space-y-3 text-body text-stone-gray">
        <li>· 내 기분 달력 (월별 이모지)</li>
        <li>· 내 활동 타임라인</li>
        <li>· 보호자 기록 중 공개된 것만 (ADD-14)</li>
      </ul>
      <div className="mt-8 h-48 rounded-xl border border-dashed border-stone-30 bg-misty-cream/60" />
    </IaPrototypeFrame>
  );
}
