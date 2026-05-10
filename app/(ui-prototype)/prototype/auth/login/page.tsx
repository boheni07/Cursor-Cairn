import Link from "next/link";

export default function AuthLoginPrototypePage() {
  return (
    <div className="max-w-md mx-auto px-4 py-12 space-y-8">
      <header className="text-center space-y-2">
        <h1 className="text-h1 font-medium text-ink">로그인</h1>
        <p className="text-body text-stone-gray">UI만 — 인증·세션 없음</p>
      </header>

      <div className="space-y-3">
        <button
          type="button"
          className="w-full py-3 rounded-lg bg-stone-10 text-ink text-body font-medium border border-stone-30"
        >
          카카오로 계속하기
        </button>
        <button
          type="button"
          className="w-full py-3 rounded-lg bg-stone-10 text-ink text-body font-medium border border-stone-30"
        >
          Apple로 계속하기
        </button>
        <button
          type="button"
          className="w-full py-3 rounded-lg bg-stone-10 text-ink text-body font-medium border border-stone-30"
        >
          Google로 계속하기
        </button>
      </div>

      <p className="text-caption text-stone-gray text-center">
        다음 단계:{" "}
        <Link href="/prototype/auth/role-select" className="text-lantern-amber underline underline-offset-2">
          역할 선택 목업
        </Link>
      </p>
    </div>
  );
}
