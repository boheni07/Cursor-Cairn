// Design Ref: §4.4 FourStonesSection — StoneCard
// hover: 테두리 lantern-amber 240ms ease-in-out (BI §11)

import type { FOUR_STONES } from "@/constants/landing";

type Stone = (typeof FOUR_STONES)[number];

const ICONS: Record<Stone["id"], React.FC<{ className?: string }>> = {
  trust: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
    </svg>
  ),
  continuity: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
    </svg>
  ),
  community: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
    </svg>
  ),
  agency: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m9 20.247-6.75-6.75L9 6.747M15 6.747l6.75 6.75L15 20.247" />
    </svg>
  ),
};

export default function StoneCard({ stone }: { stone: Stone }) {
  const Icon = ICONS[stone.id];

  return (
    <article
      className="group flex flex-col gap-4 p-6 bg-cream border border-stone-30 rounded-xl transition-colors duration-[240ms] hover:bg-amber-10 hover:border-lantern-amber"
      aria-label={`${stone.valueKo} — ${stone.description}`}
    >
      {/* 아이콘 — stone-gray, hover 시 lantern-amber */}
      <Icon className="w-6 h-6 text-stone-gray group-hover:text-lantern-amber transition-colors duration-[240ms]" />

      <div>
        {/* valueEn: 대문자 소형 텍스트 */}
        <p className="text-[11px] font-medium tracking-[0.08em] text-stone-gray uppercase mb-1">
          {stone.valueEn}
        </p>
        {/* valueKo: 한글 타이틀 */}
        <h3 className="text-[17px] font-medium text-ink mb-2">
          {stone.valueKo}
        </h3>
        <p className="text-[15px] text-stone-gray leading-[1.65]">
          {stone.description}
        </p>
      </div>
    </article>
  );
}
