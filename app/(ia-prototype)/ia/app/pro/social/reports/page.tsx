import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function ProSocialReportsPage() {
  return (
    <IaPrototypeFrame title="보고서" backHref="/ia/app/pro" kicker="기관 PDF · NEIS 향후">
      <div className="flex flex-wrap gap-3">
        <span className="rounded-lg border border-stone-30 bg-misty-cream px-4 py-2 text-caption text-ink">기관 보고서 출력</span>
        <span className="rounded-lg border border-stone-30 bg-misty-cream px-4 py-2 text-caption text-stone-gray">NEIS 연동 (예정)</span>
      </div>
    </IaPrototypeFrame>
  );
}
