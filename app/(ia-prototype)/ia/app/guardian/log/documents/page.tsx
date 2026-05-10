import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianLogDocumentsPage() {
  return (
    <IaPrototypeFrame title="문서 가져오기 /보내기" backHref="/ia/app/guardian/log" kicker="A7 · A8">
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="flex-1 rounded-xl border border-stone-30 bg-misty-cream p-5">
          <p className="text-body font-medium text-ink mb-2">NEIS PDF 가져오기</p>
          <p className="text-caption text-stone-gray">업로드 존 UI</p>
        </div>
        <div className="flex-1 rounded-xl border border-stone-30 bg-misty-cream p-5">
          <p className="text-body font-medium text-ink mb-2">PDF보내기</p>
          <p className="text-caption text-stone-gray">월 2회 무료 (Freemium IA §6)</p>
        </div>
      </div>
    </IaPrototypeFrame>
  );
}
