import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

const ROLES = [
  "보호자 (부모/법정 후견인)",
  "당사자 — 경도 (Simple UI)",
  "당사자 — 중증 (AAC UI)",
  "사회복지사",
  "특수교사",
  "치료사",
  "일반교사 (통합학급)",
  "활동지원사",
  "기관 운영자",
  "플랫폼 관리자",
] as const;

export default function AuthRolePage() {
  return (
    <IaPrototypeFrame title="역할 선택" backHref="/ia" kicker="Auth · IA §0">
      <p className="text-body text-stone-gray mb-8 max-w-xl">
        소셜 로그인 후 표시되는 역할 선택 화면입니다. (카카오 / 애플 / 구글 — UI만)
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {ROLES.map((r) => (
          <li key={r}>
            <button
              type="button"
              className="w-full rounded-lg border border-stone-30 bg-misty-cream px-4 py-3 text-left text-body text-ink transition-colors duration-[240ms] hover:border-lantern-amber/60 hover:bg-amber-10/30"
            >
              {r}
            </button>
          </li>
        ))}
      </ul>
    </IaPrototypeFrame>
  );
}
