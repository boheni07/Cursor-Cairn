import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianHomePage() {
  return (
    <IaPrototypeFrame title="홈 (대시보드)" backHref="/ia" kicker="보호자 · IA §3.1">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-5">
          <p className="text-caption text-stone-gray mb-2">자녀 프로파일</p>
          <p className="text-body font-medium text-ink">민준 · 학령기</p>
          <div className="mt-4 h-16 rounded-lg bg-amber-10/50 border border-dashed border-stone-30" />
        </div>
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-5">
          <p className="text-caption text-stone-gray mb-2">오늘의 체크리스트</p>
          <ul className="space-y-2 text-body text-stone-gray">
            <li>· 복약 확인 08:00</li>
            <li>· 발달재활 D-3</li>
          </ul>
        </div>
        <div className="rounded-xl border border-lantern-amber/40 bg-amber-10/40 p-5 md:col-span-2">
          <p className="text-caption font-medium text-ink mb-1">복지 D-Day 배너</p>
          <p className="text-body text-stone-gray">활동지원 급여 신청 마감 D-7 (플레이스홀더)</p>
        </div>
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-5 md:col-span-2">
          <p className="text-caption text-stone-gray mb-3">최근 기록 피드</p>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="min-w-[140px] rounded-lg border border-stone-30 bg-cream p-3 text-caption text-stone-gray"
              >
                타임라인 카드 {i}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2 md:col-span-2">
          {["행동로그 +", "복약 체크", "기분 기록"].map((a) => (
            <span
              key={a}
              className="rounded-lg border border-stone-30 bg-misty-cream px-4 py-2 text-caption text-ink"
            >
              {a}
            </span>
          ))}
        </div>
      </div>
    </IaPrototypeFrame>
  );
}
