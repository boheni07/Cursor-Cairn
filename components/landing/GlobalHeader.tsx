"use client";

// Design Ref: §4.1 GlobalHeader — sticky, scroll-aware, mobile hamburger
// Plan SC: SC-02 WCAG AA — role=banner, aria-label, keyboard nav

import { useState, useEffect } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/constants/landing";
import CairnMark from "@/components/landing/ui/CairnMark";
import CairnWordmark from "@/components/landing/ui/CairnWordmark";

export default function GlobalHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 메뉴 열릴 때 body 스크롤 잠금
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header
      role="banner"
      className={[
        "sticky top-0 z-50 transition-all",
        // 항상 반투명 + backdrop-blur로 모든 섹션 배경(misty-cream/amber-10/stone-10) 위에서
        // 일관된 가독성 확보. 스크롤 시 보더로 분리감 부여.
        "bg-cream/80 backdrop-blur-md",
        scrolled ? "border-b border-stone-30" : "border-b border-transparent",
        "duration-[240ms] ease-in-out",
      ].join(" ")}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* 로고 — BI System §3 Lockup: Mark + Wordmark */}
        <Link
          href="/"
          aria-label="Cairn 홈으로"
          className="flex items-center gap-2 text-ink"
        >
          <CairnMark variant="primary" size={28} ariaLabel="Cairn 마크" />
          <CairnWordmark width={70} className="text-ink" ariaLabel="cairn" />
        </Link>

        {/* 데스크톱 네비게이션 */}
        <nav aria-label="주요 메뉴" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-stone-gray hover:text-ink transition-colors duration-[240ms]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* 데스크톱 CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className="text-[15px] font-medium text-stone-gray hover:text-ink transition-colors duration-[240ms]"
          >
            로그인
          </Link>
          {/* Plan SC: SC-04 CTA 5%+ — Lantern Amber 버튼 (BI: CTA에만 사용) */}
          <Link
            href="/signup"
            className="px-4 py-2 rounded-lg bg-lantern-amber text-ink text-[15px] font-medium hover:opacity-90 transition-opacity duration-[240ms]"
          >
            시작하기 →
          </Link>
        </div>

        {/* 모바일 햄버거 버튼 */}
        <button
          type="button"
          aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden flex flex-col gap-[5px] p-2 text-ink"
        >
          <span
            className={`block h-[1.5px] w-6 bg-current transition-all duration-[240ms] ${
              menuOpen ? "translate-y-[6.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-6 bg-current transition-all duration-[240ms] ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-6 bg-current transition-all duration-[240ms] ${
              menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* 모바일 풀스크린 메뉴 */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="모바일 메뉴"
        aria-modal="true"
        className={[
          "md:hidden fixed inset-0 top-16 bg-cream z-40",
          "flex flex-col px-6 pt-8 gap-6",
          "transition-opacity duration-[240ms]",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-[20px] font-medium text-ink py-2 border-b border-stone-10"
          >
            {link.label}
          </a>
        ))}
        <div className="mt-4 flex flex-col gap-3">
          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="text-center py-3 text-[17px] font-medium text-stone-gray border border-stone-30 rounded-lg"
          >
            로그인
          </Link>
          <Link
            href="/signup"
            onClick={() => setMenuOpen(false)}
            className="text-center py-3 text-[17px] font-medium bg-lantern-amber text-ink rounded-lg"
          >
            시작하기 →
          </Link>
        </div>
      </div>
    </header>
  );
}
