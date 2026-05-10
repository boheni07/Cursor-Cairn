/** 당사자 Simple UI — 오늘 (IA §4.2) */
export default function PersonTodayPrototypePage() {
  return (
    <main className="max-w-lg mx-auto px-4 py-8 space-y-8">
      <header>
        <p className="text-caption text-stone-gray">오늘</p>
        <h1 className="mt-1 text-h2 font-medium text-ink">오늘 기분은 어때요?</h1>
      </header>

      <div className="flex flex-wrap gap-3 justify-center">
        {["😊", "😐", "😟", "🥳"].map((emoji) => (
          <button
            key={emoji}
            type="button"
            className="w-16 h-16 rounded-2xl bg-misty-cream border border-stone-30 text-3xl leading-none hover:border-lantern-amber transition-colors duration-standard"
            aria-label={`기분 ${emoji}`}
          >
            {emoji}
          </button>
        ))}
      </div>

      <section className="rounded-xl border border-stone-30 bg-misty-cream/80 p-5">
        <p className="text-body font-medium text-ink">오늘 할 일</p>
        <p className="mt-2 text-caption text-stone-gray">알림 카드 더미 — 서버 연동 없음</p>
      </section>
    </main>
  );
}
