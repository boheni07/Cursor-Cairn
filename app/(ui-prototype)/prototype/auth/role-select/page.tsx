import Link from "next/link";

const ROLES = [
  { id: "guardian", label: "보호자", desc: "자녀 기록·복지·권한 관리" },
  { id: "person", label: "당사자", desc: "Simple UI / AAC — 추후 분기" },
  { id: "professional", label: "전문가", desc: "사복사·교사·치료사 등" },
  { id: "support", label: "활동지원사", desc: "현장 행동 로그 입력" },
  { id: "org", label: "기관 운영자", desc: "프로그램·정원 관리" },
] as const;

export default function RoleSelectPrototypePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8">
      <header className="space-y-2">
        <h1 className="text-h1 font-medium text-ink">역할을 선택해 주세요</h1>
        <p className="text-body text-stone-gray">
          카드는 시각 목업입니다. 클릭해도 저장되지 않습니다.
        </p>
      </header>

      <ul className="grid sm:grid-cols-2 gap-4">
        {ROLES.map((r) => (
          <li key={r.id}>
            <button
              type="button"
              className="w-full text-left rounded-xl border border-stone-30/80 bg-misty-cream p-5 hover:border-lantern-amber/60 hover:bg-amber-10/40 transition-colors duration-standard"
            >
              <span className="text-body font-medium text-ink">{r.label}</span>
              <p className="mt-2 text-caption text-stone-gray leading-relaxed">{r.desc}</p>
            </button>
          </li>
        ))}
      </ul>

      <p className="text-caption text-stone-gray">
        보호자 셸 예시:{" "}
        <Link href="/prototype/app/guardian" className="text-lantern-amber underline underline-offset-2">
          /prototype/app/guardian
        </Link>
      </p>
    </div>
  );
}
