import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

const FEATURES = [
  { id: "lifelog", title: "통합 기록 (Life-Log)", body: "생애주기 연속 기록 · 타임라인 · 멀티미디어" },
  { id: "matching", title: "AI 복지 매칭", body: "급여 추천 · D-Day · 서류 체크리스트" },
  { id: "community", title: "커뮤니티 허브", body: "자조모임 · 게시판 · 선배 보호자 연결" },
  { id: "safety", title: "QR 응급카드", body: "비계정 스캔 · 응급 정보" },
] as const;

export default function FeaturesIaPage() {
  return (
    <IaPrototypeFrame title="기능 소개" backHref="/ia">
      <div className="grid gap-6 sm:grid-cols-2">
        {FEATURES.map((f) => (
          <article key={f.id} id={f.id} className="rounded-xl border border-stone-30 bg-misty-cream p-6 scroll-mt-24">
            <div className="mb-4 h-12 w-12 rounded-lg bg-amber-10 border border-stone-30" aria-hidden />
            <h2 className="text-h3 font-medium text-ink mb-2">{f.title}</h2>
            <p className="text-body text-stone-gray">{f.body}</p>
          </article>
        ))}
      </div>
    </IaPrototypeFrame>
  );
}
