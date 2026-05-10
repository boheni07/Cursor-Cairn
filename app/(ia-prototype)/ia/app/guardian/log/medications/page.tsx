import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianLogMedicationsPage() {
  return (
    <IaPrototypeFrame title="복약 관리" backHref="/ia/app/guardian/log" kicker="A3">
      <ul className="space-y-3">
        {["아침", "점심", "저녁"].map((t) => (
          <li key={t} className="flex items-center justify-between rounded-lg border border-stone-30 bg-misty-cream px-4 py-3">
            <span className="text-body text-ink">{t}</span>
            <span className="text-caption text-stone-gray">체크 UI</span>
          </li>
        ))}
      </ul>
    </IaPrototypeFrame>
  );
}
