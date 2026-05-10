import Link from "next/link";

/** 공통 상단 바 — UI 목업 전용임을 표시 */
export default function PrototypeBanner() {
  return (
    <div
      role="banner"
      className="sticky top-0 z-50 border-b border-hairline bg-amber-10 text-ink"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-caption">
        <p className="font-medium">
          <span aria-hidden className="inline-block w-1.5 h-1.5 rounded-full bg-lantern-amber mr-2 align-middle" />
          UI 프로토타입 — 기능·API·DB 없음 · 팀 검토용
        </p>
        <Link
          href="/prototype"
          className="text-stone-gray hover:text-ink underline underline-offset-2 transition-colors duration-standard ease-standard"
        >
          목록으로
        </Link>
      </div>
    </div>
  );
}
