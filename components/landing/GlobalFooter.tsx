"use client";

// Design Ref: §2 파일 구조 — GlobalFooter (뉴스레터 폼 포함)
// Plan SC: SC-07 — 뉴스레터 폼 제출 정상 작동

import Link from "next/link";
import { useActionState } from "react";
import { subscribeNewsletter, type NewsletterFormState } from "@/lib/actions/newsletter";
import CairnMark from "@/components/landing/ui/CairnMark";
import CairnWordmark from "@/components/landing/ui/CairnWordmark";

const FOOTER_LINKS = {
  서비스: [
    { label: "기능 소개", href: "/#features" },
    { label: "요금제", href: "/#pricing" },
    { label: "파트너십", href: "/#partners" },
  ],
  회사: [
    { label: "브랜드 소개", href: "/about" },
    { label: "문의하기", href: "/contact" },
  ],
  정책: [
    { label: "개인정보처리방침", href: "/privacy" },
    { label: "이용약관", href: "/terms" },
  ],
} as const;

const INITIAL_STATE: NewsletterFormState = { success: false };

export default function GlobalFooter() {
  const [state, formAction, isPending] = useActionState(subscribeNewsletter, INITIAL_STATE);

  return (
    <footer
      role="contentinfo"
      className="bg-stone-90 text-stone-30"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* 브랜드 블록 — BI System §3 Lockup (다크 환경 reverse) */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-3 text-stone-10">
              <CairnMark variant="primary" size={26} ariaLabel="Cairn 마크" />
              <CairnWordmark width={70} className="text-stone-10" ariaLabel="cairn" />
            </div>
            <p className="text-caption leading-5.5 text-stone-30">
              한 사람이 남긴 돌이,
              <br />
              다음 사람의 길이 됩니다.
            </p>
          </div>

          {/* 링크 섹션 */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <p className="text-caption font-medium text-stone-10 uppercase tracking-[0.06em] mb-4">
                {section}
              </p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-stone-30 hover:text-stone-10 transition-colors duration-240"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 뉴스레터 구독 */}
        <div id="newsletter" className="border-t border-stone-70 pt-10 mb-10">
          <p className="text-body font-medium text-stone-10 mb-2">
            Cairn 뉴스레터
          </p>
          <p className="text-caption text-stone-30 mb-4">
            새로운 기능과 복지 정책 소식을 먼저 받아보세요.
          </p>

          {state.success ? (
            <p
              role="status"
              className="text-[14px] text-stone-10 py-2"
            >
              구독해주셔서 감사합니다. 소식을 가장 먼저 전해드릴게요.
            </p>
          ) : (
            <form
              action={formAction}
              className="flex gap-2 max-w-sm"
              aria-label="뉴스레터 구독 폼"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                이메일 주소
              </label>
              <div className="flex-1 flex flex-col gap-1">
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  placeholder="이메일 주소"
                  required
                  autoComplete="email"
                  aria-describedby={state.error ? "newsletter-error" : undefined}
                  aria-invalid={!!state.error}
                  className="px-3 py-2 rounded-lg bg-stone-70 text-stone-10 text-[14px] placeholder:text-stone-30 border border-stone-70 focus:border-lantern-amber focus:outline-none transition-colors duration-240"
                />
                {state.error && (
                  <p
                    id="newsletter-error"
                    role="alert"
                    className="text-[12px] text-trail-red"
                  >
                    {state.error}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={isPending}
                className="px-4 py-2 rounded-lg bg-lantern-amber text-ink text-[14px] font-medium hover:opacity-90 transition-opacity duration-240 whitespace-nowrap disabled:opacity-60"
              >
                {isPending ? "처리 중..." : "구독하기"}
              </button>
            </form>
          )}
        </div>

        {/* 사업자 정보 + 저작권 */}
        <div className="border-t border-stone-70 pt-8 flex flex-col sm:flex-row justify-between gap-3">
          {/* Plan SC: SC-02 WCAG AA — stone-30 on stone-90 = 11.8:1 대비 */}
          <div className="text-[12px] text-stone-30 leading-[20px]">
            <p>케언 주식회사 · 대표이사 OOO · 사업자등록번호 000-00-00000</p>
            <p>서울특별시 OO구 OO로 00 · contact@cairn.kr</p>
          </div>
          <p className="text-[12px] text-stone-30">
            © 2026 Cairn. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
