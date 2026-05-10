import IaProtoCard from "@/components/ia-prototype/IaProtoCard";
import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianWelfareHubPage() {
  return (
    <IaPrototypeFrame title="복지 (Welfare Match)" backHref="/ia/app/guardian/home" kicker="IA §3.1">
      <div className="grid gap-3 sm:grid-cols-2">
        <IaProtoCard href="/ia/app/guardian/welfare/recommend" title="맞춤 급여 추천" description="C1 · D-Day · 체크리스트" />
        <IaProtoCard href="/ia/app/guardian/welfare/programs" title="지역 프로그램" description="C4 · 정원 현황" />
        <IaProtoCard href="/ia/app/guardian/welfare/calendar" title="복지 캘린더" description="C2 · D-30 알림" />
        <IaProtoCard href="/ia/app/guardian/welfare/roadmap" title="복지 로드맵" description="유료 기능 표시" tag="유료" />
      </div>
    </IaPrototypeFrame>
  );
}
