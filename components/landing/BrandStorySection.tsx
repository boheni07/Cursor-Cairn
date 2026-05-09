// Design Ref: §4.3 BrandStorySection (S-02) — 60% 화면 비움, 중앙 정렬
// BI 철학: 어원(케언) 소개 + 돌무더기 일러스트 + 단단한 어조

function StonesIllustration({ className }: { className?: string }) {
  // 돌무더기 선화 — Lantern Amber 강조 (BI: 2% 비율 준수)
  return (
    <svg
      className={className}
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* 바닥 돌들 — Stone Gray */}
      <ellipse cx="60" cy="90" rx="38" ry="8" fill="#C8CDC9" opacity="0.4" />
      <ellipse cx="38" cy="82" rx="22" ry="11" fill="#5B6660" opacity="0.6" />
      <ellipse cx="80" cy="84" rx="18" ry="9" fill="#5B6660" opacity="0.5" />
      {/* 중간 돌들 */}
      <ellipse cx="52" cy="70" rx="16" ry="8" fill="#3F4744" opacity="0.7" />
      <ellipse cx="72" cy="72" rx="13" ry="7" fill="#5B6660" opacity="0.6" />
      {/* 상단 돌들 */}
      <ellipse cx="58" cy="58" rx="12" ry="7" fill="#3F4744" opacity="0.8" />
      <ellipse cx="68" cy="60" rx="9" ry="6" fill="#5B6660" opacity="0.5" />
      {/* 꼭대기 돌 — Lantern Amber 강조 */}
      <ellipse cx="60" cy="47" rx="8" ry="5.5" fill="#C4923D" opacity="0.85" />
      {/* 빛 효과 */}
      <ellipse cx="58" cy="45" rx="3" ry="2" fill="#E5C485" opacity="0.6" />
    </svg>
  );
}

export default function BrandStorySection() {
  return (
    <section
      id="brand-story"
      aria-labelledby="brand-story-heading"
      className="py-14 bg-amber-10"
    >
      {/* 60% 화면 비움 원칙 — max-w-2xl 중앙 정렬 */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">

        {/* 어원 뱃지 — 옅은 보더 pill로 격조 (사용자 피드백 반영) */}
        <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-[12px] font-medium tracking-[0.08em] text-stone-gray uppercase border border-lantern-amber/40 bg-cream/40 rounded-full">
          Cairn &nbsp;[keərn] &nbsp;·&nbsp; 케언
        </span>

        {/* 어원 설명 — 한 호흡으로 읽히도록 줄바꿈 정리 */}
        <p className="text-body-l text-ink leading-[1.7]">
          스코틀랜드 게일어 <em className="not-italic font-medium">càrn</em>에서 유래.
          등산로에서 앞서간 사람이 다음 사람을 위해 쌓아둔 돌무더기.
        </p>

        {/* 구분선 */}
        <div className="my-7 h-px bg-stone-30 w-12 mx-auto" aria-hidden="true" />

        {/* 핵심 메시지 */}
        <h2
          id="brand-story-heading"
          className="text-[22px] sm:text-h2 font-medium text-ink leading-[1.4]"
        >
          한 가족의 기록이,
          <br className="hidden sm:block" />
          {" "}다음 가족의 이정표가 됩니다.
        </h2>

        <p className="mt-6 text-body text-stone-gray leading-[1.75]">
          지적장애 가족의 여정은 짙은 안개 속 산길과 같습니다.
          <br className="hidden sm:block" />
          모두가 같은 시행착오를 처음부터 다시 겪어야 하는 현실.
          <br className="hidden sm:block" />
          Cairn은 먼저 걸은 사람의 경험을 다음 사람의 단단한 표식으로 남깁니다.
        </p>

        {/* 돌무더기 일러스트 */}
        <StonesIllustration className="mt-8 mx-auto w-24 h-auto" />

      </div>
    </section>
  );
}
