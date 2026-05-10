import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function ProSocialIepPage() {
  return (
    <IaPrototypeFrame title="IEP 작성" backHref="/ia/app/pro" kicker="자립·지역사회·전환">
      <p className="text-caption text-stone-gray mb-4">공동 편집 현황 · 버전 이력 (ADD-05) · 긴급 수정 요청 (ADD-07)</p>
      <div className="h-56 rounded-xl border border-dashed border-stone-30 bg-misty-cream/60" />
    </IaPrototypeFrame>
  );
}
