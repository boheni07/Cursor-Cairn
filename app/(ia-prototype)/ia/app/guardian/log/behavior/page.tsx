import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianLogBehaviorPage() {
  return (
    <IaPrototypeFrame title="행동 일지 (ABC)" backHref="/ia/app/guardian/log" kicker="A2">
      <p className="text-body text-stone-gray mb-6">안테시던트 · 행동 · 결과 입력 폼 (UI만)</p>
      <div className="rounded-xl border border-stone-30 bg-misty-cream p-4 space-y-3">
        <div className="h-10 rounded bg-cream border border-stone-30" />
        <div className="h-10 rounded bg-cream border border-stone-30" />
        <div className="h-24 rounded bg-cream border border-stone-30" />
      </div>
    </IaPrototypeFrame>
  );
}
