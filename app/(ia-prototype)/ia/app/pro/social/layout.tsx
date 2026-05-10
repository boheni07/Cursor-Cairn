import Link from "next/link";
import IaAppTopBar from "@/components/ia-prototype/IaAppTopBar";
import IaSideNav from "@/components/ia-prototype/IaSideNav";

const NAV = [
  { href: "/ia/app/pro/social/cases", label: "담당 케이스" },
  { href: "/ia/app/pro/social/iep", label: "IEP 작성" },
  { href: "/ia/app/pro/social/parent-comms", label: "보호자 소통" },
  { href: "/ia/app/pro/social/reports", label: "보고서" },
];

export default function ProSocialLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-0 flex-1 flex flex-col bg-cream">
      <IaAppTopBar roleLabel="전문가 · 사회복지사" />
      <div className="flex flex-1 min-h-0">
        <nav className="flex flex-wrap gap-2 border-b border-stone-30 bg-misty-cream/50 px-4 py-3 lg:hidden">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="rounded-md border border-stone-30 bg-misty-cream px-3 py-1.5 text-caption text-ink hover:border-lantern-amber/50"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <IaSideNav title="메뉴" items={NAV} />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
