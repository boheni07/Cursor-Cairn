import Link from "next/link";

type LinkItem = { href: string; label: string; hint?: string };

function LinkCard({ href, label, hint }: LinkItem) {
  return (
    <li>
      <Link
        href={href}
        className="block rounded-xl border border-stone-30/70 bg-misty-cream px-5 py-4 shadow-none hover:border-lantern-amber/50 hover:bg-amber-10/30 transition-colors duration-standard ease-standard"
      >
        <span className="text-body font-medium text-ink">{label}</span>
        {hint ? <p className="mt-1 text-caption text-stone-gray">{hint}</p> : null}
      </Link>
    </li>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-[18px] font-medium text-ink border-l-[3px] border-lantern-amber pl-3">
        {title}
      </h2>
      <ul className="grid sm:grid-cols-2 gap-3">{children}</ul>
    </section>
  );
}

const PUBLIC: LinkItem[] = [
  {
    href: "/prototype/public/how-it-works",
    label: "이런 분께 도움돼요",
    hint: "IA `/how-it-works` — 페르소나별 앵커 목업",
  },
  {
    href: "/prototype/public/features",
    label: "기능 소개",
    hint: "IA `/features` — lifelog·matching 등 섹션 목업",
  },
  {
    href: "/prototype/public/partners",
    label: "파트너십",
    hint: "IA `/partners` — B2B/B2G 목업",
  },
  {
    href: "/prototype/public/blog",
    label: "블로그 · 소식",
    hint: "IA `/blog` — 카드 리스트 목업",
  },
  {
    href: "/prototype/public/accessibility",
    label: "접근성 안내",
    hint: "IA `/accessibility`",
  },
];

const AUTH: LinkItem[] = [
  {
    href: "/prototype/auth/login",
    label: "로그인 (더미)",
    hint: "소셜 버튼 UI만",
  },
  {
    href: "/prototype/auth/role-select",
    label: "역할 선택",
    hint: "보호자·당사자·전문가 등 카드 선택 목업",
  },
];

const APP: LinkItem[] = [
  {
    href: "/prototype/app/guardian",
    label: "보호자 앱 셸",
    hint: "하단 5탭 — IA §4 보호자",
  },
  {
    href: "/prototype/app/person/simple/today",
    label: "당사자 Simple UI",
    hint: "하단 4탭 — IA §4.2",
  },
];

export default function PrototypeHubPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-14">
      <header className="space-y-4">
        <p className="text-caption font-medium text-stone-gray uppercase tracking-[0.06em]">
          Cairn · UX 목업
        </p>
        <h1 className="text-[32px] font-medium text-ink leading-tight">UI 프로토타입 허브</h1>
        <p className="text-body text-stone-gray max-w-2xl leading-relaxed">
          실제 라우트와 겹치지 않도록 경로는 모두{" "}
          <code className="text-[13px] px-1.5 py-0.5 rounded bg-stone-10 text-ink">/prototype</code>
          아래에 두었습니다. 공개 사이트 실구현은{" "}
          <Link href="/" className="text-lantern-amber underline underline-offset-2">
            /
          </Link>
          ,{" "}
          <Link href="/about" className="text-lantern-amber underline underline-offset-2">
            /about
          </Link>
          등을 사용하세요.
        </p>
      </header>

      <Section title="공개 사이트 (IA에만 있던 페이지)">
        {PUBLIC.map((item) => (
          <LinkCard key={item.href} {...item} />
        ))}
      </Section>

      <Section title="인증 레이어 (더미)">{AUTH.map((item) => <LinkCard key={item.href} {...item} />)}</Section>

      <Section title="앱 셸 (역할별 내비 목업)">{APP.map((item) => <LinkCard key={item.href} {...item} />)}</Section>

      <footer className="text-caption text-stone-gray pt-4 border-t border-stone-30/50">
        문서 기준: <span className="text-ink font-medium">docs/00-pm/platform-ia.md</span>
      </footer>
    </main>
  );
}
