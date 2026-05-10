import Link from "next/link";
import IaAppTopBar from "@/components/ia-prototype/IaAppTopBar";
import IaSideNav from "@/components/ia-prototype/IaSideNav";

const NAV = [
  { href: "/ia/app/institution/programs", label: "프로그램 관리" },
  { href: "/ia/app/institution/users", label: "이용자 현황" },
  { href: "/ia/app/institution/license", label: "라이선스 관리" },
  { href: "/ia/app/institution/dpa", label: "위수탁 계약" },
];

export default function InstitutionPrototypeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-0 flex-1 flex flex-col bg-cream">
      <IaAppTopBar roleLabel="기관 운영자" />
      <div className="flex flex-1 min-h-0 flex-col lg:flex-row">
        <nav className="flex flex-wrap gap-2 border-b border-stone-30 bg-misty-cream/50 px-4 py-3 lg:hidden">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="rounded-md border border-stone-30 bg-misty-cream px-3 py-1.5 text-caption text-ink"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <IaSideNav title="기관 포털" items={NAV} />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
