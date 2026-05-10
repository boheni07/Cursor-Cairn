import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function PartnersIaPage() {
  return (
    <IaPrototypeFrame title="파트너십 · B2B / B2G" backHref="/ia">
      <div className="grid gap-8 lg:grid-cols-2">
        <section id="institution" className="scroll-mt-24 rounded-xl border border-stone-30 bg-stone-10 p-6">
          <h2 className="text-h3 font-medium text-ink mb-3">복지기관 · 특수학교</h2>
          <p className="text-body text-stone-gray mb-6 leading-relaxed">
            기관 SaaS · 파일럿 · 전문가 계정 초대 (IA §1.2, §3.8)
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="rounded-lg border border-stone-30 bg-misty-cream px-4 py-2 text-caption text-ink">
              도입 문의 (UI만)
            </span>
            <span className="rounded-lg border border-stone-30 bg-misty-cream px-4 py-2 text-caption text-ink">
              파일럿 신청 (UI만)
            </span>
          </div>
        </section>
        <section id="government" className="scroll-mt-24 rounded-xl border border-stone-30 bg-stone-10 p-6">
          <h2 className="text-h3 font-medium text-ink mb-3">지자체 · 정부</h2>
          <p className="text-body text-stone-gray mb-6 leading-relaxed">
            정책 연계 · 익명 통계 인사이트 (IA §1.2)
          </p>
          <div className="h-32 rounded-lg border border-dashed border-stone-30 bg-cream/40" aria-hidden />
        </section>
      </div>
    </IaPrototypeFrame>
  );
}
