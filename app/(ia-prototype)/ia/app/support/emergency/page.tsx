import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function SupportEmergencyPage() {
  return (
    <IaPrototypeFrame title="응급카드" backHref="/ia" kicker="G2">
      <div className="rounded-xl border border-stone-30 bg-misty-cream p-6 text-center">
        <p className="text-body text-stone-gray mb-4">담당 당사자 QR 조회</p>
        <div className="mx-auto h-40 w-40 rounded-lg border border-stone-30 bg-cream" aria-hidden />
        <p className="mt-4 text-caption text-stone-gray">비상 연락처 즉시 전화 (UI만)</p>
      </div>
    </IaPrototypeFrame>
  );
}
