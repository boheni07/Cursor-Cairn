import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianLogTimelinePage() {
  return (
    <IaPrototypeFrame title="생애 타임라인" backHref="/ia/app/guardian/log" kicker="A1">
      <div className="h-64 rounded-xl border border-dashed border-stone-30 bg-misty-cream/50 flex items-center justify-center text-caption text-stone-gray">
        세로 타임라인 · 필터 UI 자리
      </div>
    </IaPrototypeFrame>
  );
}
