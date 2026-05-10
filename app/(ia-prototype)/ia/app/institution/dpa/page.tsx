import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function InstitutionDpaPage() {
  return (
    <IaPrototypeFrame title="데이터 처리 위수탁" backHref="/ia" kicker="ADD-23">
      <div className="rounded-xl border border-stone-30 bg-misty-cream p-5 text-body text-stone-gray leading-relaxed">
        계약서 요약 · 갱신일 · 담당자 연락처 (UI만)
      </div>
    </IaPrototypeFrame>
  );
}
