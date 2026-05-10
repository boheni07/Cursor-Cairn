type PrototypePlaceholderProps = {
  title: string;
  summary: string;
  sections?: { heading: string; lines: string[] }[];
};

/** 더미 본문 블록 — IA § 스크린 목업용 */
export function PrototypePlaceholder({
  title,
  summary,
  sections = [],
}: PrototypePlaceholderProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <header className="space-y-3">
        <p className="text-caption font-medium text-stone-gray uppercase tracking-[0.06em]">
          UI 목업
        </p>
        <h1 className="text-[28px] sm:text-h1 font-medium text-ink leading-tight">{title}</h1>
        <p className="text-body text-stone-gray max-w-2xl leading-relaxed">{summary}</p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {sections.map((s) => (
          <section
            key={s.heading}
            className="rounded-xl border border-stone-30/60 bg-misty-cream/60 p-6 space-y-4"
          >
            <h2 className="text-[18px] font-medium text-ink">{s.heading}</h2>
            <ul className="space-y-2 text-body text-stone-gray list-disc list-inside leading-relaxed">
              {s.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="text-caption text-stone-gray border-t border-stone-30/40 pt-6">
        버튼·폼 제출은 연결하지 않았습니다. 레이아웃·카피·정보 위계만 확인하세요.
      </p>
    </div>
  );
}
