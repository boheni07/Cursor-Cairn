"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type IaTabBarVariant = "guardian" | "person" | "support";

const TABS: Record<IaTabBarVariant, { href: string; label: string }[]> = {
  guardian: [
    { href: "/ia/app/guardian/home", label: "홈" },
    { href: "/ia/app/guardian/log", label: "기록" },
    { href: "/ia/app/guardian/welfare", label: "복지" },
    { href: "/ia/app/guardian/community", label: "커뮤니티" },
    { href: "/ia/app/guardian/settings", label: "설정" },
  ],
  person: [
    { href: "/ia/app/person/today", label: "오늘" },
    { href: "/ia/app/person/story", label: "기록 보기" },
    { href: "/ia/app/person/programs", label: "프로그램" },
    { href: "/ia/app/person/me", label: "나" },
  ],
  support: [
    { href: "/ia/app/support/home", label: "홈" },
    { href: "/ia/app/support/record", label: "기록하기" },
    { href: "/ia/app/support/emergency", label: "응급카드" },
  ],
};

function tabActive(variant: IaTabBarVariant, pathname: string, href: string): boolean {
  if (pathname === href) return true;
  if (variant === "guardian") {
    if (href === "/ia/app/guardian/log") return pathname.startsWith("/ia/app/guardian/log");
    if (href === "/ia/app/guardian/welfare") return pathname.startsWith("/ia/app/guardian/welfare");
    if (href === "/ia/app/guardian/community") return pathname.startsWith("/ia/app/guardian/community");
    if (href === "/ia/app/guardian/settings") return pathname.startsWith("/ia/app/guardian/settings");
  }
  if (variant === "support") {
    if (href === "/ia/app/support/record") return pathname.startsWith("/ia/app/support/record");
    if (href === "/ia/app/support/emergency") return pathname.startsWith("/ia/app/support/emergency");
  }
  return false;
}

type IaTabBarProps = {
  variant: IaTabBarVariant;
};

export default function IaTabBar({ variant }: IaTabBarProps) {
  const pathname = usePathname();
  const tabs = TABS[variant];

  return (
    <nav
      aria-label="주요 메뉴"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-stone-30 bg-misty-cream/95 pb-[max(8px,env(safe-area-inset-bottom,0px))] backdrop-blur-sm"
    >
      <ul className="mx-auto flex max-w-lg justify-around gap-1 px-2 py-2">
        {tabs.map((tab) => {
          const active = tabActive(variant, pathname, tab.href);
          return (
            <li key={tab.href} className="min-w-0 flex-1">
              <Link
                href={tab.href}
                className={`flex flex-col items-center rounded-md px-1 py-2 text-[11px] font-medium transition-colors duration-[240ms] sm:text-caption ${
                  active ? "text-ink bg-amber-10/60" : "text-stone-gray hover:text-ink"
                }`}
              >
                <span className="truncate text-center leading-tight">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
