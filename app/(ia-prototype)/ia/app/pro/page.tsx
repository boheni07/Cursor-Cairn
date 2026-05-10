import IaProtoCard from "@/components/ia-prototype/IaProtoCard";
import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function ProHubPage() {
  return (
    <IaPrototypeFrame title="전문가 앱 허브" backHref="/ia" kicker="IA §3.5–3.7">
      <p className="text-body text-stone-gray mb-8 max-w-2xl">
        단일 앱 내 역할 전환 가정 (IA-04). 웹에서는 사이드바, 모바일은 하단 탭으로 축약 가능합니다.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <IaProtoCard href="/ia/app/pro/social/cases" title="사회복지사" description="케이스 · IEP · 보호자 소통 · 보고서" />
        <IaProtoCard href="/ia/app/pro/special-ed/students" title="특수교사" description="담당 학생 · 교육 목표 섹션" />
        <IaProtoCard href="/ia/app/pro/gen-ed/observation" title="일반교사" description="통합학급 관찰 일지 전용" />
      </div>
    </IaPrototypeFrame>
  );
}
