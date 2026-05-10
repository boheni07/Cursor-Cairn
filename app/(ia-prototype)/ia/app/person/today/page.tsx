import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function PersonTodayPage() {
  return (
    <IaPrototypeFrame title="오늘" backHref="/ia" kicker="당사자 Simple UI · IA §3.2">
      <div className="flex flex-col items-center gap-6">
        <button
          type="button"
          className="min-h-[60px] min-w-[200px] rounded-2xl bg-lantern-amber px-8 py-4 text-body font-medium text-ink opacity-70"
          disabled
        >
          오늘 기분 기록
        </button>
        <div className="w-full max-w-md rounded-xl border border-stone-30 bg-misty-cream p-4 text-center text-caption text-stone-gray">
          음성 메모 일기 (MOD-11) · 오늘 할 일 + 알림
        </div>
      </div>
    </IaPrototypeFrame>
  );
}
