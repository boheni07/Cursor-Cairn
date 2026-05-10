import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianWelfareRecommendPage() {
  return (
    <IaPrototypeFrame title="나에게 맞는 급여 추천" backHref="/ia/app/guardian/welfare" kicker="C1">
      <div className="space-y-4">
        <div className="rounded-xl border border-lantern-amber/50 bg-amber-10/40 p-4">
          <p className="text-caption font-medium text-ink">D-12 · 활동지원 급여</p>
          <p className="text-body text-stone-gray mt-1">추천 카드 · AI 면책 문구 자리</p>
        </div>
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-4 text-caption text-stone-gray">
          서류 체크리스트 + 공문서 링크 (ADD-09)
        </div>
      </div>
    </IaPrototypeFrame>
  );
}
