import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianCommunityGroupsPage() {
  return (
    <IaPrototypeFrame title="자조모임 탐색" backHref="/ia/app/guardian/community" kicker="D1">
      <div className="mb-4 flex flex-wrap gap-2">
        {["강남", "발달재활", "주말"].map((t) => (
          <span key={t} className="rounded-full border border-stone-30 px-3 py-1 text-caption text-stone-gray">
            {t}
          </span>
        ))}
      </div>
      <div className="space-y-3">
        {["수요일 저녁 부모 모임", "청년 자립 준비반"].map((n) => (
          <div key={n} className="rounded-xl border border-stone-30 bg-misty-cream p-4 text-body text-ink">
            {n}
          </div>
        ))}
      </div>
    </IaPrototypeFrame>
  );
}
