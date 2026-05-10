import IaAppTopBar from "@/components/ia-prototype/IaAppTopBar";
import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function ProGenEdObservationPage() {
  return (
    <div className="min-h-0 flex-1 flex flex-col bg-cream">
      <IaAppTopBar roleLabel="전문가 · 일반교사" />
      <IaPrototypeFrame title="통합학급 관찰 일지" backHref="/ia/app/pro" kicker="IA §3.7">
        <p className="text-body text-stone-gray mb-6">담당 학생 2~3명 · 당일 특이사항 · 특수교사 알림 (ADD-06)</p>
        <div className="h-48 rounded-xl border border-stone-30 bg-misty-cream p-4 text-caption text-stone-gray">
          단일 화면 폼 + 작성 이력
        </div>
      </IaPrototypeFrame>
    </div>
  );
}
