import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

const POSTS = [
  { title: "리빙랩에서 배운 것", date: "2026-05-01", excerpt: "프로토타입 요약 카드" },
  { title: "Trail at Dawn 디자인 철학", date: "2026-04-20", excerpt: "BI와 접근성" },
  { title: "베타 가족 이야기", date: "2026-04-10", excerpt: "스토리텔링 자리" },
];

export default function BlogIaPage() {
  return (
    <IaPrototypeFrame title="블로그 · 스토리" backHref="/ia">
      <ul className="flex flex-col gap-4">
        {POSTS.map((p) => (
          <li key={p.title}>
            <article className="rounded-xl border border-stone-30 bg-misty-cream p-5 transition-colors duration-[240ms] hover:border-lantern-amber/50">
              <p className="text-caption text-stone-gray mb-1">{p.date}</p>
              <h2 className="text-body font-medium text-ink">{p.title}</h2>
              <p className="mt-2 text-caption text-stone-gray">{p.excerpt}</p>
            </article>
          </li>
        ))}
      </ul>
    </IaPrototypeFrame>
  );
}
