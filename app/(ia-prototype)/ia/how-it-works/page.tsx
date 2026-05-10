import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

const AUDIENCES = [
  { id: "guardian", title: "보호자", copy: "매번 처음부터 설명하지 않아도 되는 곳. 기록이 기관을 넘어 이어집니다." },
  { id: "person", title: "당사자", copy: "오늘 기분과 활동을 나만의 방식으로 남깁니다." },
  { id: "professional", title: "전문가", copy: "근거 있는 기록으로 함께 걷는 지원." },
  { id: "support-worker", title: "활동지원사", copy: "현장에서 30초 안에 남기는 행동 기록." },
] as const;

export default function HowItWorksPage() {
  return (
    <IaPrototypeFrame title="이런 분께 도움이 됩니다" backHref="/ia">
      <p className="text-body-l text-stone-gray mb-10 max-w-2xl">
        IA §1.2 <code className="text-caption rounded bg-stone-10 px-1">/how-it-works</code> 및 앵커 섹션에 대응하는 단일 화면입니다.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {AUDIENCES.map((a) => (
          <section
            key={a.id}
            id={a.id}
            className="scroll-mt-24 rounded-xl border border-stone-30 bg-misty-cream p-6"
          >
            <h2 className="text-h3 font-medium text-ink mb-3">{a.title}</h2>
            <p className="text-body text-stone-gray leading-relaxed">{a.copy}</p>
            <div className="mt-6 h-24 rounded-lg border border-dashed border-stone-30 bg-cream/50 flex items-center justify-center text-caption text-stone-gray">
              일러스트 · 인용 카드 영역
            </div>
          </section>
        ))}
      </div>
    </IaPrototypeFrame>
  );
}
