import IaAppTopBar from "@/components/ia-prototype/IaAppTopBar";
import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function AdminPrototypePage() {
  return (
    <div className="min-h-0 flex-1 flex flex-col bg-cream">
      <IaAppTopBar roleLabel="플랫폼 관리자" />
      <IaPrototypeFrame title="운영 콘솔 (요약)" backHref="/ia" kicker="IA §2 역할">
        <div className="grid gap-3 sm:grid-cols-2">
          {["기관 승인 대기", "신고 큐", "시스템 공지", "감사 로그"].map((t) => (
            <div key={t} className="rounded-xl border border-stone-30 bg-misty-cream p-4 text-body font-medium text-ink">
              {t}
            </div>
          ))}
        </div>
      </IaPrototypeFrame>
    </div>
  );
}
