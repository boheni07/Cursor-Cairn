// P1 페이지 — 브랜드 소개 (팀·스토리 콘텐츠는 추후 추가 예정)

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "브랜드 소개",
  description: "Cairn이 만들어지는 이유, 함께하는 사람들, 그리고 우리가 걷는 길.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="bg-misty-cream min-h-[80vh]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="text-caption font-medium tracking-[0.08em] text-stone-gray uppercase mb-6">
          About
        </p>
        <h1 className="text-[32px] sm:text-h1 font-medium text-slate-charcoal leading-[1.3] mb-6">
          한 사람이 남긴 돌이,
          <br />
          다음 사람의 길이 됩니다.
        </h1>
        <p className="text-body text-stone-gray leading-[28px] mb-12">
          Cairn의 브랜드 소개 페이지를 준비 중입니다.
          <br />
          팀과 서비스의 이야기를 곧 전해드리겠습니다.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center px-5 py-2.5 rounded-lg bg-lantern-amber text-slate-charcoal text-[14px] font-medium hover:opacity-90 transition-opacity duration-240"
          >
            홈으로 돌아가기
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center px-5 py-2.5 rounded-lg border border-stone-30 text-slate-charcoal text-[14px] font-medium hover:border-stone-gray transition-colors duration-240"
          >
            문의하기
          </Link>
        </div>
      </div>
    </main>
  );
}
