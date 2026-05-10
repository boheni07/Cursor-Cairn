import IaAppTopBar from "@/components/ia-prototype/IaAppTopBar";
import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function PersonAacPage() {
  return (
    <div className="min-h-0 flex-1 flex flex-col bg-cream pb-8">
      <IaAppTopBar roleLabel="당사자 (AAC UI)" />
      <IaPrototypeFrame title="AAC 상징 보드 홈" backHref="/ia" kicker="IA §3.3 · 탭 없음">
        <div className="space-y-8">
          <section>
            <h2 className="text-h3 font-medium text-ink mb-3">기분 상징 보드 (F2)</h2>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-xl border border-stone-30 bg-misty-cream flex items-center justify-center text-caption text-stone-gray"
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-h3 font-medium text-ink mb-3">활동 상징 보드</h2>
            <div className="h-24 rounded-xl border border-dashed border-stone-30 bg-amber-10/30" />
          </section>
          <section>
            <button
              type="button"
              className="w-full rounded-xl border-2 border-lantern-amber bg-misty-cream py-4 text-body font-medium text-ink opacity-70"
              disabled
            >
              Co-use 모드 활성화 (F4)
            </button>
            <p className="mt-2 text-caption text-stone-gray text-center">지원자 확인 → 당사자 최종 확인 (ADD-03)</p>
          </section>
          <section>
            <h2 className="text-h3 font-medium text-ink mb-3">오늘 기록 보기</h2>
            <div className="min-h-[100px] rounded-xl border border-stone-30 bg-misty-cream p-4 text-caption text-stone-gray">
              선택한 상징 카드 모음
            </div>
          </section>
        </div>
      </IaPrototypeFrame>
    </div>
  );
}
