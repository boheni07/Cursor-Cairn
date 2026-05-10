import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function InstitutionLicensePage() {
  return (
    <IaPrototypeFrame title="라이선스 관리" backHref="/ia" kicker="H3 · ADD-21">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-4">
          <p className="text-body font-medium text-ink">전문가 계정 초대</p>
          <p className="text-caption text-stone-gray mt-1">라이선스 포함</p>
        </div>
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-4">
          <p className="text-body font-medium text-ink">구독 관리</p>
        </div>
      </div>
    </IaPrototypeFrame>
  );
}
