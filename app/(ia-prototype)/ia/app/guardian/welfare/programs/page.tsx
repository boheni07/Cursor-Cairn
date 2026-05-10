import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianWelfareProgramsPage() {
  return (
    <IaPrototypeFrame title="지역 프로그램 찾기" backHref="/ia/app/guardian/welfare" kicker="C4">
      <div className="grid gap-3 sm:grid-cols-2">
        {["청소년 발달재활", "주말 자조모임", "직업훈련 대기"].map((n) => (
          <div key={n} className="rounded-xl border border-stone-30 bg-misty-cream p-4">
            <p className="text-body font-medium text-ink">{n}</p>
            <p className="text-caption text-stone-gray mt-2">정원 12/15 · 업데이트 2일 전</p>
          </div>
        ))}
      </div>
    </IaPrototypeFrame>
  );
}
