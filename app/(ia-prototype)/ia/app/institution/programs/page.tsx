import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function InstitutionProgramsPage() {
  return (
    <IaPrototypeFrame title="프로그램 관리" backHref="/ia" kicker="H1">
      <ul className="list-disc pl-5 space-y-2 text-body text-stone-gray mb-6">
        <li>등록 · 즉시 게시 vs 24h 검토 (ADD-08)</li>
        <li>정원 실시간 (ADD-10)</li>
        <li>수정 / 종료</li>
      </ul>
      <div className="h-40 rounded-xl border border-dashed border-stone-30 bg-misty-cream/60" />
    </IaPrototypeFrame>
  );
}
