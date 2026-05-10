import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function PersonProgramsPage() {
  return (
    <IaPrototypeFrame title="프로그램" backHref="/ia" kicker="IA §3.2">
      <div className="grid gap-3">
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-4">
          <p className="text-body font-medium text-ink">추천 프로그램</p>
          <p className="text-caption text-stone-gray mt-1">정원 현황 표시</p>
        </div>
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-4">
          <p className="text-body font-medium text-ink">신청한 프로그램</p>
        </div>
      </div>
    </IaPrototypeFrame>
  );
}
