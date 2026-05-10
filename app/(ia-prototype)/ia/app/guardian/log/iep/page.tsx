import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianLogIepPage() {
  return (
    <IaPrototypeFrame title="IEP / 교육 계획" backHref="/ia/app/guardian/log" kicker="B1">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-4">
          <p className="text-caption text-stone-gray mb-2">현재 문서</p>
          <p className="text-body font-medium text-ink">2026 IEP v3</p>
        </div>
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-4">
          <p className="text-caption text-stone-gray mb-2">공유 전문가</p>
          <p className="text-body text-stone-gray">사회복지사 · 특수교사 (플레이스홀더)</p>
        </div>
      </div>
    </IaPrototypeFrame>
  );
}
