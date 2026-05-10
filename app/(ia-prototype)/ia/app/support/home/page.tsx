import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function SupportHomePage() {
  return (
    <IaPrototypeFrame title="홈" backHref="/ia" kicker="활동지원사 · IA §3.4">
      <div className="space-y-4">
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-4">
          <p className="text-body font-medium text-ink mb-2">담당 당사자 목록</p>
          <p className="text-caption text-stone-gray">보호자 부여 기간 표시</p>
        </div>
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-4">
          <p className="text-body font-medium text-ink mb-2">오늘 일정 · 동행 현황</p>
        </div>
        <p className="text-caption text-stone-gray border-t border-stone-30 pt-3">오프라인 표시 + 마지막 동기화 (MOD-08)</p>
      </div>
    </IaPrototypeFrame>
  );
}
