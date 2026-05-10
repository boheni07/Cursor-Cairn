import IaProtoCard from "@/components/ia-prototype/IaProtoCard";
import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianLogHubPage() {
  return (
    <IaPrototypeFrame title="기록 (Life-Log)" backHref="/ia/app/guardian/home" kicker="보호자 · IA §3.1">
      <div className="grid gap-3 sm:grid-cols-2">
        <IaProtoCard href="/ia/app/guardian/log/timeline" title="생애 타임라인" description="A1 · 연도/영역 필터" />
        <IaProtoCard href="/ia/app/guardian/log/behavior" title="행동 일지 (ABC)" description="A2" />
        <IaProtoCard href="/ia/app/guardian/log/medications" title="복약 관리" description="A3 · 알림 수신자" />
        <IaProtoCard href="/ia/app/guardian/log/medical" title="의료 기록" description="A4" />
        <IaProtoCard href="/ia/app/guardian/log/mood" title="기분 기록" description="A6 · 이모지/사진" />
        <IaProtoCard href="/ia/app/guardian/log/iep" title="IEP / 교육 계획" description="B1 · 버전 이력" />
        <IaProtoCard href="/ia/app/guardian/log/documents" title="문서 가져오기/보내기" description="A7 NEIS · A8 PDF" />
      </div>
      <p className="mt-8 text-caption text-stone-gray border-t border-stone-30 pt-4">
        오프라인 상태 표시바 (MOD-08) — 구현 시 하단 고정
      </p>
    </IaPrototypeFrame>
  );
}
