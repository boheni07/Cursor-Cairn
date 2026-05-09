// Cairn BI System v1.0 — Mark Component
// Source: docs/Cairn BI/system/Cairn BI System.html §1
// "세 개의 돌 + 하나의 등불" — 240u 그리드, ink+amber 2색

type Variant = "primary" | "mono" | "outline" | "reverse";

interface CairnMarkProps {
  variant?: Variant;
  size?: number | string;
  className?: string;
  /** "primary"는 ink+amber, "reverse"는 cream+amber, "mono"는 단색, "outline"은 라인 */
  ariaLabel?: string;
}

/**
 * Cairn Mark — 3 stones + 1 lantern
 * - Primary: ink stones + amber lantern
 * - Reverse: cream stones + amber lantern (다크 배경용)
 * - Mono: 단색 (currentColor) — 파비콘·1색 인쇄용
 * - Outline: 외곽선만 + amber lantern — 데보싱·박 처리용
 */
export default function CairnMark({
  variant = "primary",
  size = 32,
  className,
  ariaLabel = "Cairn",
}: CairnMarkProps) {
  // 240u 그리드 위 캡슐 곡선 3개 + 등불 원
  const stones = (
    <>
      {/* base stone (anchor) — 1.6x */}
      <path d="M 24 200 C 24 184, 64 168, 120 168 C 176 168, 216 184, 216 200 C 216 216, 176 226, 120 226 C 64 226, 24 216, 24 200 Z" />
      {/* mid stone — 1.3x, ±4u left */}
      <path d="M 36 138 C 36 124, 70 112, 116 112 C 162 112, 196 124, 196 138 C 196 152, 162 162, 116 162 C 70 162, 36 152, 36 138 Z" />
      {/* upper stone — 0.95x, ±6u right */}
      <path d="M 64 88 C 64 78, 90 70, 122 70 C 154 70, 178 78, 178 88 C 178 98, 154 106, 122 106 C 90 106, 64 98, 64 88 Z" />
    </>
  );

  const stonesOutline = (
    <>
      <path d="M 24 200 C 24 184, 64 168, 120 168 C 176 168, 216 184, 216 200 C 216 216, 176 226, 120 226 C 64 226, 24 216, 24 200 Z" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M 36 138 C 36 124, 70 112, 116 112 C 162 112, 196 124, 196 138 C 196 152, 162 162, 116 162 C 70 162, 36 152, 36 138 Z" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M 64 88 C 64 78, 90 70, 122 70 C 154 70, 178 78, 178 88 C 178 98, 154 106, 122 106 C 90 106, 64 98, 64 88 Z" fill="none" stroke="currentColor" strokeWidth="3" />
    </>
  );

  if (variant === "outline") {
    return (
      <svg
        viewBox="0 0 240 240"
        width={size}
        height={size}
        className={className}
        role="img"
        aria-label={ariaLabel}
      >
        {stonesOutline}
        <circle cx="120" cy="40" r="14" fill="#C4923D" />
      </svg>
    );
  }

  if (variant === "mono") {
    return (
      <svg
        viewBox="0 0 240 240"
        width={size}
        height={size}
        fill="currentColor"
        className={className}
        role="img"
        aria-label={ariaLabel}
      >
        {stones}
        <circle cx="120" cy="40" r="14" />
      </svg>
    );
  }

  // primary or reverse — stones use currentColor, lantern is always amber
  return (
    <svg
      viewBox="0 0 240 240"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      role="img"
      aria-label={ariaLabel}
    >
      {stones}
      <circle cx="120" cy="40" r="14" fill="#C4923D" />
    </svg>
  );
}
