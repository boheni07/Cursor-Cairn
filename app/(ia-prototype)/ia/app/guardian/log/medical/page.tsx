import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianLogMedicalPage() {
  return (
    <IaPrototypeFrame title="의료 기록" backHref="/ia/app/guardian/log" kicker="A4">
      <div className="rounded-xl border border-stone-30 bg-misty-cream p-5 text-body text-stone-gray">
        진단명 · 병력 · 검사 결과 · 담당 의사 메모 (목록 + 상세 레이아웃 자리)
      </div>
    </IaPrototypeFrame>
  );
}
