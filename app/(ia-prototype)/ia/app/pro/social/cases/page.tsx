import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function ProSocialCasesPage() {
  return (
    <IaPrototypeFrame title="담당 케이스" backHref="/ia/app/pro" kicker="사회복지사">
      <div className="space-y-3">
        {["김민준 가족", "이서연 가족"].map((name) => (
          <div key={name} className="rounded-xl border border-stone-30 bg-misty-cream p-4 flex justify-between items-center">
            <span className="text-body font-medium text-ink">{name}</span>
            <span className="text-caption text-stone-gray">열람 로그</span>
          </div>
        ))}
      </div>
    </IaPrototypeFrame>
  );
}
