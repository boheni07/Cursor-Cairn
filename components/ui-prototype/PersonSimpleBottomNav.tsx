"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const BASE = "/prototype/app/person/simple";

const TABS = [
  { href: `${BASE}/today`, label: "오늘" },
  { href: `${BASE}/story`, label: "기록 보기" },
  { href: `${BASE}/programs`, label: "프로그램" },
  { href: `${BASE}/me`, label: "나" },
] as const;

export default function PersonSimpleBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="당사자 Simple UI 하단 탭"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-stone-30/80 bg-cream/95 backdrop-blur-sm"
    >
      <ul className="max-w-lg mx-auto grid grid-cols-4 gap-1 px-2 py-2">
        {TABS.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                className={`flex flex-col items-center justify-center py-3 rounded-lg text-[13px] font-medium transition-colors duration-standard ease-standard ${
                  active ? "text-lantern-amber bg-amber-10/50" : "text-stone-gray hover:text-ink"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
