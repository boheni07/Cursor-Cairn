/** 보호자 홈 — IA §4.1 대시보드 목업 */
export default function GuardianHomePrototypePage() {
  return (
    <main className="max-w-lg mx-auto px-4 py-8 space-y-6">
      <header>
        <p className="text-caption font-medium text-stone-gray">보호자 · 홈</p>
        <h1 className="mt-1 text-h2 font-medium text-ink">안녕하세요, 김OO님</h1>
      </header>

      <section className="rounded-xl border border-stone-30/70 bg-cream/80 p-5 space-y-3">
        <p className="text-caption text-stone-gray uppercase tracking-[0.06em]">자녀 프로필</p>
        <p className="text-body font-medium text-ink">민준 · 학령기</p>
        <p className="text-caption text-stone-gray">최근 활동: 더미 타임라인 3건 자리</p>
      </section>

      <section className="rounded-xl border border-stone-30/70 bg-amber-10/50 p-5 space-y-2">
        <p className="text-body font-medium text-ink">오늘의 체크리스트</p>
        <ul className="text-caption text-stone-gray space-y-1 list-disc list-inside">
          <li>복약 확인 (09:00)</li>
          <li>행동 일지 초안</li>
        </ul>
      </section>

      <section className="rounded-xl border border-stone-30/70 bg-misty-cream p-5 space-y-2">
        <p className="text-body font-medium text-ink">복지 D-Day</p>
        <p className="text-caption text-stone-gray">신청 마감 배너 카드 자리 (데이터 없음)</p>
      </section>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className="flex-1 min-w-[120px] py-3 rounded-lg bg-lantern-amber text-ink text-caption font-medium"
        >
          행동 로그 +
        </button>
        <button type="button" className="flex-1 min-w-[120px] py-3 rounded-lg border border-stone-30 text-ink text-caption font-medium">
          기분 기록
        </button>
      </div>
    </main>
  );
}
