import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

const ROWS = [
  { item: "색상 대비", detail: "Slate / Misty 기준 AAA 목표" },
  { item: "Lantern Amber", detail: "본문 금지 — 버튼·큰 제목만" },
  { item: "키보드 탐색", detail: "포커스 링 2px" },
  { item: "폰트 확대 200%", detail: "레이아웃 유지" },
  { item: "모션", detail: "prefers-reduced-motion 준수" },
];

export default function AccessibilityIaPage() {
  return (
    <IaPrototypeFrame title="접근성 안내" backHref="/ia">
      <p className="text-body text-stone-gray mb-8 max-w-2xl leading-relaxed">
        IA §1.5 요약. 실제 감사 결과는 별도 페이지로 연결할 수 있습니다.
      </p>
      <div className="overflow-hidden rounded-xl border border-stone-30">
        <table className="w-full text-left text-body">
          <thead className="bg-stone-10 text-caption uppercase tracking-wide text-stone-gray">
            <tr>
              <th className="px-4 py-3 font-medium">항목</th>
              <th className="px-4 py-3 font-medium">설명</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.item} className="border-t border-stone-30">
                <td className="px-4 py-3 font-medium text-ink">{r.item}</td>
                <td className="px-4 py-3 text-stone-gray">{r.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </IaPrototypeFrame>
  );
}
