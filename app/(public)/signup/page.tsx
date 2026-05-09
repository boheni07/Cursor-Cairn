import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "시작하기 — 출시 예정",
  description: "Cairn 서비스가 곧 출시됩니다. 뉴스레터를 구독하고 가장 먼저 소식을 받아보세요.",
};

export default function SignupPage() {
  return (
    <div className="bg-cream min-h-[80vh] flex items-center">
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-16 text-center w-full">

        {/* 케언 표식 아이콘 */}
        <div className="flex justify-center mb-10">
          <svg viewBox="0 0 48 64" width="36" height="48" aria-hidden="true">
            <ellipse cx="24" cy="60" rx="22" ry="4" fill="#C8CDC9" opacity="0.5" />
            <ellipse cx="24" cy="56" rx="20" ry="4.5" fill="#3F4744" />
            <ellipse cx="24" cy="46" rx="16" ry="4" fill="#5B6660" />
            <ellipse cx="24" cy="37" rx="13" ry="3.5" fill="#3F4744" />
            <ellipse cx="24" cy="29" rx="10" ry="3" fill="#5B6660" />
            <ellipse cx="24" cy="22" rx="7.5" ry="3" fill="#3F4744" />
            <ellipse cx="24" cy="15" rx="6" ry="2.5" fill="#C4923D" />
          </svg>
        </div>

        <p className="text-[11px] font-medium tracking-[0.12em] text-stone-gray uppercase mb-4">
          Coming Soon
        </p>
        <h1 className="text-[28px] font-medium text-ink leading-tight mb-5">
          첫 번째 돌을 쌓을 준비를 하고 있습니다.
        </h1>
        <p className="text-[15px] text-stone-gray leading-[1.7] mb-10">
          Cairn 서비스가 곧 출시됩니다.
          <br />
          뉴스레터를 구독하시면 가장 먼저 소식을 전해드립니다.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/#newsletter"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-lantern-amber text-ink text-[15px] font-medium hover:opacity-90 transition-opacity duration-240"
          >
            뉴스레터 구독하기
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-stone-30 text-ink text-[15px] font-medium hover:border-stone-gray transition-colors duration-240"
          >
            사전 문의하기
          </Link>
        </div>

        <p className="mt-10 text-[13px] text-stone-gray">
          이미 계정이 있으신가요?{" "}
          <Link href="/login" className="text-ink hover:underline underline-offset-2">
            로그인
          </Link>
        </p>
      </div>
    </div>
  );
}
