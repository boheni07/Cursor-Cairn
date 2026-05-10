import Link from "next/link";

type IaPrototypeFrameProps = {
  title: string;
  kicker?: string;
  backHref?: string;
  backLabel?: string;
  children: React.ReactNode;
};

export default function IaPrototypeFrame({
  title,
  kicker = "IA 프로토타입",
  backHref,
  backLabel = "← 뒤로",
  children,
}: IaPrototypeFrameProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-28">
      {backHref ? (
        <Link
          href={backHref}
          className="inline-block text-caption text-stone-gray hover:text-ink mb-4 transition-colors duration-[240ms]"
        >
          {backLabel}
        </Link>
      ) : null}
      <p className="text-caption text-stone-gray tracking-[0.04em] uppercase mb-2">{kicker}</p>
      <h1 className="text-[28px] sm:text-h1 font-medium text-ink leading-tight mb-4">{title}</h1>
      <div
        role="note"
        className="rounded-lg border border-stone-30 bg-amber-10/50 px-4 py-3 text-body text-ink mb-8"
      >
        기능 미구현 — 레이아웃·정보구조·카피 확인용입니다. (platform-ia.md v1.1)
      </div>
      {children}
    </div>
  );
}
