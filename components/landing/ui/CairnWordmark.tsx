// Cairn BI System v1.0 — Wordmark
// Source: docs/Cairn BI/system/Cairn BI System.html §3
// 'cairn' 모두 소문자, 마지막 'n'의 우측 줄기를 x-height 위로 들어올린 커스텀 letterform
// 들어올린 줄기 끝에 amber 등불 점

interface CairnWordmarkProps {
  /** 색상 — 텍스트 색 (currentColor) */
  className?: string;
  /** 너비 — 비율 380:120 유지 */
  width?: number | string;
  height?: number | string;
  ariaLabel?: string;
}

export default function CairnWordmark({
  className,
  width = 120,
  height,
  ariaLabel = "cairn",
}: CairnWordmarkProps) {
  // viewBox 380x120 기준. 비율 유지를 위해 height auto 권장
  const computedHeight = height ?? (typeof width === "number" ? width * (120 / 380) : undefined);

  return (
    <svg
      viewBox="0 0 380 120"
      width={width}
      height={computedHeight}
      fill="currentColor"
      className={className}
      role="img"
      aria-label={ariaLabel}
    >
      {/* c */}
      <path d="M 50 80 a 28 28 0 1 1 0 -40 l -10 8 a 18 18 0 1 0 0 24 z" />
      {/* a */}
      <path
        fillRule="evenodd"
        d="M 70 60 a 22 22 0 0 1 44 0 v 28 h -10 v -4 a 18 18 0 0 1 -34 -2 c 0 -10 8 -16 18 -18 l 16 -3 v -1 a 12 12 0 0 0 -24 0 z M 80 78 a 8 8 0 0 0 16 0 v -4 l -12 2 c -3 0.6 -4 1.6 -4 2 z"
      />
      {/* i */}
      <rect x="124" y="40" width="10" height="48" />
      <circle cx="129" cy="28" r="6" />
      {/* r */}
      <path d="M 144 40 v 48 h 10 v -22 c 0 -10 6 -16 16 -16 v -10 c -7 0 -12 3 -16 8 v -8 z" />
      {/* n with lifted right stem */}
      <path d="M 178 40 v 48 h 10 v -24 a 12 12 0 0 1 24 0 v 14 h 10 v -34 a 22 22 0 0 0 -34 -8 v -4 z" />
      {/* the lifted stem: extends above x-height like a marker */}
      <rect x="212" y="20" width="10" height="40" />
      {/* amber lantern dot above the lifted n */}
      <circle cx="217" cy="10" r="6" fill="#C4923D" />
    </svg>
  );
}
