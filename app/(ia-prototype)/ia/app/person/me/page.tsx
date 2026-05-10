import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function PersonMePage() {
  return (
    <IaPrototypeFrame title="나 (프로필)" backHref="/ia" kicker="IA §3.2">
      <div className="space-y-4">
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-4 text-body text-ink">내 정보</div>
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-4 text-body text-ink">공유 설정 (E1)</div>
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-4 text-body text-ink">도움말</div>
      </div>
    </IaPrototypeFrame>
  );
}
