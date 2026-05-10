"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/prototype/app/guardian", label: "홈" },
  { href: "/prototype/app/guardian/record", label: "기록" },
  { href: "/prototype/app/guardian/welfare", label: "복지" },
  { href: "/prototype/app/guardian/community", label: "커뮤니티" },
  { href: "/prototype/app/guardian/settings", label: "설정" },
] as const;

export default function GuardianBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="보호자 하단 탭"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-stone-30/80 bg-misty-cream/95 backdrop-blur-sm pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="max-w-lg mx-auto flex justify-between px-2 py-2">
        {TABS.map(({ href, label }) => {
          const active =
            href === "/prototype/app/guardian"
              ? pathname === "/prototype/app/guardian"
              : pathname === href;

          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={`flex flex-col items-center gap-1 py-2 rounded-lg text-caption font-medium transition-colors duration-standard ease-standard ${
                  active ? "text-lantern-amber" : "text-stone-gray hover:text-ink"
                }`}
              >
                <span className="sr-only">{label}</span>
                <span aria-hidden className="text-[11px]">
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
