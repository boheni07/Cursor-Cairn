type IaAppTopBarProps = {
  roleLabel: string;
  online?: boolean;
};

export default function IaAppTopBar({ roleLabel, online = true }: IaAppTopBarProps) {
  return (
    <div className="sticky top-[53px] z-30 border-b border-stone-30 bg-cream/95 backdrop-blur-sm lg:top-0">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <p className="text-caption text-stone-gray">
          <span className="font-medium text-ink">{roleLabel}</span>
          <span className="mx-2 text-stone-30">·</span>
          마지막 동기화 09:41
        </p>
        <div className="flex items-center gap-3">
          <span
            className={`h-2 w-2 rounded-full ${online ? "bg-moss-green" : "bg-trail-red"}`}
            title={online ? "온라인" : "오프라인"}
          />
          <button
            type="button"
            className="relative rounded-md border border-stone-30 p-2 text-stone-gray hover:text-ink"
            aria-label="알림"
            disabled
          >
            <span className="sr-only">알림</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden className="stroke-current">
              <path d="M12 22a2 2 0 002-2H10a2 2 0 002 2z" strokeWidth="1.5" />
              <path
                d="M18 8a6 6 0 10-12 0c0 7-3 7-3 7h18s-3 0-3-7"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
