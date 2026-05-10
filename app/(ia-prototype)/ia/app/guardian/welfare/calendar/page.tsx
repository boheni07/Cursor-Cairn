import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianWelfareCalendarPage() {
  return (
    <IaPrototypeFrame title="복지 캘린더" backHref="/ia/app/guardian/welfare" kicker="C2">
      <div className="h-72 rounded-xl border border-dashed border-stone-30 bg-misty-cream/60 flex items-center justify-center text-caption text-stone-gray">
        월간 그리드 + D-30 사전 알림 설정
      </div>
    </IaPrototypeFrame>
  );
}
