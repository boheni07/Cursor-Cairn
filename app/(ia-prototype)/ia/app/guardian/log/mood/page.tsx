import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianLogMoodPage() {
  return (
    <IaPrototypeFrame title="기분 기록" backHref="/ia/app/guardian/log" kicker="A6">
      <div className="flex flex-wrap gap-3">
        {["😊", "😐", "😟", "🎵", "📷"].map((e) => (
          <button
            key={e}
            type="button"
            className="flex h-14 w-14 items-center justify-center rounded-xl border border-stone-30 bg-misty-cream text-2xl opacity-60"
            disabled
          >
            {e}
          </button>
        ))}
      </div>
    </IaPrototypeFrame>
  );
}
