import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function InstitutionUsersPage() {
  return (
    <IaPrototypeFrame title="이용자 현황" backHref="/ia" kicker="복지 매칭 연결 통계">
      <div className="rounded-xl border border-stone-30 bg-misty-cream p-6 text-body text-stone-gray text-center">
        차트 · 테이블 자리
      </div>
    </IaPrototypeFrame>
  );
}
