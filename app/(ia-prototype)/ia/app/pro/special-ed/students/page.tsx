import IaAppTopBar from "@/components/ia-prototype/IaAppTopBar";
import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function ProSpecialEdStudentsPage() {
  return (
    <div className="min-h-0 flex-1 flex flex-col bg-cream">
      <IaAppTopBar roleLabel="전문가 · 특수교사" />
      <IaPrototypeFrame title="담당 학생" backHref="/ia/app/pro" kicker="IA §3.6">
        <ul className="space-y-3 text-body text-stone-gray mb-6">
          <li>· IEP 열람 + 교육 목표 섹션 편집</li>
          <li>· 의료 기록 접근 완전 차단 (MOD-07)</li>
          <li>· 일반교사 관찰일지 참고 (ADD-06)</li>
          <li>· 긴급 IEP 수정 요청 처리 (ADD-07)</li>
        </ul>
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-4">학생 카드 리스트</div>
      </IaPrototypeFrame>
    </div>
  );
}
