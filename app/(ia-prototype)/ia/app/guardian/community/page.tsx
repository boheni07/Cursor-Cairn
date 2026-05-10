import IaProtoCard from "@/components/ia-prototype/IaProtoCard";
import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianCommunityHubPage() {
  return (
    <IaPrototypeFrame title="커뮤니티" backHref="/ia/app/guardian/home" kicker="IA §3.1">
      <div className="grid gap-3 sm:grid-cols-2">
        <IaProtoCard href="/ia/app/guardian/community/groups" title="자조모임 탐색" description="D1 · 지역·관심사 필터" />
        <IaProtoCard href="/ia/app/guardian/community/board" title="정보 게시판" description="D2" />
        <IaProtoCard href="/ia/app/guardian/community/mentor" title="선배 보호자 연결" description="D3" />
      </div>
    </IaPrototypeFrame>
  );
}
