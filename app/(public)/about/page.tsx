import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "브랜드 소개",
  description:
    "Cairn이 만들어지는 이유, 우리가 믿는 가치, 그리고 함께 걷는 이야기.",
};

export default function AboutPage() {
  return (
    <div className="bg-cream">

      {/* 히어로 — 브랜드 본질 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
        <p className="text-[12px] font-medium tracking-[0.08em] text-stone-gray uppercase mb-4">
          About Cairn
        </p>
        <h1 className="text-[28px] sm:text-[36px] font-medium text-ink leading-[1.3] mb-6">
          한 사람이 남긴 돌이,
          <br className="hidden sm:block" />
          {" "}다음 사람의 길이 됩니다.
        </h1>
        <p className="text-[15px] text-stone-gray leading-[1.75] max-w-xl mx-auto">
          Cairn [keərn] · 케언. 스코틀랜드 게일어{" "}
          <em className="not-italic text-ink">càrn</em>에서 유래한 단어로,
          먼저 지나간 사람이 다음 사람을 위해 길에 쌓아두는 돌무더기입니다.
          지적장애 가족의 기록과 경험이 다음 가족의 길잡이가 되는 플랫폼—
          당신의 한 줄이 누군가의 막막한 밤을 밝힙니다.
        </p>
      </section>

      {/* 브랜드 약속 */}
      <section className="bg-stone-10 border-y border-stone-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-[12px] font-medium tracking-[0.08em] text-stone-gray uppercase mb-6 text-center">
            Brand Promise · 브랜드 약속
          </p>
          <blockquote className="border-l-2 border-lantern-amber pl-7">
            <p className="text-h3 font-medium text-ink leading-[1.65] mb-4">
              당신은 이 길을 혼자 걷지 않습니다.
              <br />
              누군가 먼저 다녀갔고,
              <br />
              당신은 다음 사람을 위해 표식을 남기게 됩니다.
            </p>
            <p className="text-caption text-stone-gray italic">
              You'll never walk this path alone — because someone has been here
              before, and you'll mark it for those who come after.
            </p>
          </blockquote>
        </div>
      </section>

      {/* 우리가 믿는 원칙 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <p className="text-[12px] font-medium tracking-[0.08em] text-stone-gray uppercase mb-6 text-center">
          우리가 선택하는 것들
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { priority: "Trust", over: "Speed", ko: "빠른 출시보다 안전한 출시." },
            { priority: "Continuity", over: "Novelty", ko: "새 기능보다 끊기지 않는 기록." },
            { priority: "Community", over: "Authority", ko: "전문가 권위보다 동료의 경험." },
            { priority: "Agency", over: "Convenience", ko: "편리한 자동화보다 당사자의 선택권." },
          ].map((item) => (
            <div
              key={item.priority}
              className="flex items-center gap-3 py-3 px-4 bg-stone-10 rounded-lg border border-stone-30 text-[13px]"
            >
              <span className="font-medium text-ink">{item.priority}</span>
              <span className="text-stone-gray">&gt;</span>
              <span className="text-stone-gray">{item.over}</span>
              <span className="text-stone-gray ml-auto text-right">{item.ko}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 보이스 & 톤 */}
      <section className="bg-stone-10 border-y border-stone-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-[12px] font-medium tracking-[0.08em] text-stone-gray uppercase mb-6 text-center">
            우리는 이렇게 말합니다
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { do: "차분하고 단단한 동행자처럼", dont: "다급한 마케터처럼" },
              { do: "구체적인 도움을 약속", dont: "추상적인 위로만" },
              { do: '"함께"라는 주어', dont: '"우리가 해드립니다"라는 일방적 어조' },
              { do: "가족의 전문성을 존중", dont: "가족을 수혜자로 대상화" },
            ].map((row, i) => (
              <div
                key={i}
                className="bg-cream rounded-lg border border-stone-30 p-4 flex gap-3"
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 mt-2 rounded-full bg-lantern-amber shrink-0"
                />
                <div>
                  <p className="text-caption text-ink">{row.do}</p>
                  <p className="text-[12px] text-stone-gray line-through mt-1">{row.dont}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 브랜드 아이덴티티 시스템 */}
      <section className="bg-stone-10 border-b border-stone-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">

          <p className="text-[12px] font-medium tracking-[0.08em] text-stone-gray uppercase mb-3 text-center">
            Brand Identity System · BI v1.0
          </p>
          <h2 className="text-h2 font-medium text-ink text-center mb-10">
            시각 언어도 표식이다.
          </h2>

          {/* §01 — 마크 의미 */}
          <div className="grid md:grid-cols-2 gap-px bg-ink rounded-xl overflow-hidden mb-2">
            <div className="bg-cream flex flex-col items-center justify-center py-12 px-8 gap-5 relative">
              <span className="absolute top-4 left-5 text-[10px] font-medium tracking-[0.14em] text-stone-gray uppercase">§ 01 · The Mark</span>
              <svg width="100" height="100" viewBox="0 0 240 240" aria-label="Cairn 마크">
                <path d="M 24 200 C 24 184, 64 168, 120 168 C 176 168, 216 184, 216 200 C 216 216, 176 226, 120 226 C 64 226, 24 216, 24 200 Z" fill="#2C3330"/>
                <path d="M 36 138 C 36 124, 70 112, 116 112 C 162 112, 196 124, 196 138 C 196 152, 162 162, 116 162 C 70 162, 36 152, 36 138 Z" fill="#2C3330"/>
                <path d="M 64 88 C 64 78, 90 70, 122 70 C 154 70, 178 78, 178 88 C 178 98, 154 106, 122 106 C 90 106, 64 98, 64 88 Z" fill="#2C3330"/>
                <circle cx="120" cy="40" r="14" fill="#C4923D"/>
              </svg>
              <span className="text-[10px] font-medium tracking-[0.14em] text-stone-gray uppercase">세 개의 돌 + 하나의 등불</span>
            </div>
            <div className="bg-cream px-8 py-10 flex flex-col justify-center gap-5">
              <div>
                <p className="text-[10px] font-medium tracking-[0.14em] text-stone-gray uppercase mb-2">세 개의 돌</p>
                <p className="text-caption text-ink leading-[1.7]">
                  아래로 갈수록 넓어지는 세 개의 돌은 <strong className="font-medium">신뢰·연속성·연대</strong>를 뜻한다.
                  좌우로 ±4~6 단위씩 비대칭 오프셋된 형태는 사람의 손으로 쌓은 불완전한 균형—
                  기계가 아닌 사람이 만든다는 것을 암시한다.
                </p>
              </div>
              <div>
                <p className="text-[10px] font-medium tracking-[0.14em] text-stone-gray uppercase mb-2">분리된 등불 점 (Lantern)</p>
                <p className="text-caption text-ink leading-[1.7]">
                  돌 무더기 위에 <strong className="font-medium text-lantern-amber">Amber</strong> 원 하나가 떠 있다.
                  아직 도착하지 않은 다음 사람을 향한 방향성—
                  이 표식이 다음 사람의 길이 된다는 핵심 은유다.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-stone-30">
                {[
                  { label: "형태", value: "캡슐 + 원", sub: "단 두 가지" },
                  { label: "비대칭", value: "±4 / ±6 unit", sub: "인간적 균형" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-[10px] text-stone-gray uppercase tracking-widest mb-1">{s.label}</p>
                    <p className="text-[13px] font-medium text-ink">{s.value}</p>
                    <p className="text-[11px] text-stone-gray">{s.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 라이트 / 다크 변형 */}
          <div className="grid grid-cols-2 gap-px bg-ink mb-10">
            <div className="bg-cream flex items-center justify-center py-6 gap-4 relative">
              <span className="absolute top-3 left-4 text-[9px] tracking-[0.14em] text-stone-gray uppercase">Light</span>
              <svg width="48" height="48" viewBox="0 0 240 240" aria-hidden="true">
                <path d="M 24 200 C 24 184, 64 168, 120 168 C 176 168, 216 184, 216 200 C 216 216, 176 226, 120 226 C 64 226, 24 216, 24 200 Z" fill="#2C3330"/>
                <path d="M 36 138 C 36 124, 70 112, 116 112 C 162 112, 196 124, 196 138 C 196 152, 162 162, 116 162 C 70 162, 36 152, 36 138 Z" fill="#2C3330"/>
                <path d="M 64 88 C 64 78, 90 70, 122 70 C 154 70, 178 78, 178 88 C 178 98, 154 106, 122 106 C 90 106, 64 98, 64 88 Z" fill="#2C3330"/>
                <circle cx="120" cy="40" r="14" fill="#C4923D"/>
              </svg>
              <p className="text-[12px] text-stone-gray">Ink + Amber</p>
            </div>
            <div className="bg-ink flex items-center justify-center py-6 gap-4 relative">
              <span className="absolute top-3 left-4 text-[9px] tracking-[0.14em] uppercase" style={{color:"rgba(239,231,213,0.45)"}}>Dark</span>
              <svg width="48" height="48" viewBox="0 0 240 240" aria-hidden="true">
                <path d="M 24 200 C 24 184, 64 168, 120 168 C 176 168, 216 184, 216 200 C 216 216, 176 226, 120 226 C 64 226, 24 216, 24 200 Z" fill="#EFE7D5"/>
                <path d="M 36 138 C 36 124, 70 112, 116 112 C 162 112, 196 124, 196 138 C 196 152, 162 162, 116 162 C 70 162, 36 152, 36 138 Z" fill="#EFE7D5"/>
                <path d="M 64 88 C 64 78, 90 70, 122 70 C 154 70, 178 78, 178 88 C 178 98, 154 106, 122 106 C 90 106, 64 98, 64 88 Z" fill="#EFE7D5"/>
                <circle cx="120" cy="40" r="14" fill="#C4923D"/>
              </svg>
              <p className="text-[12px]" style={{color:"rgba(239,231,213,0.6)"}}>Cream + Amber</p>
            </div>
          </div>

          {/* §02 — 워드마크 의미 */}
          <div className="mb-10">
            <p className="text-[10px] font-medium tracking-[0.14em] text-stone-gray uppercase mb-3">§ 02 · Wordmark</p>
            <div className="bg-cream border border-stone-30 rounded-xl px-8 py-8">
              <div className="flex justify-center mb-6">
                <svg width="220" height="70" viewBox="0 0 380 120" aria-label="cairn 워드마크">
                  <g fill="#2C3330">
                    <path d="M 50 80 a 28 28 0 1 1 0 -40 l -10 8 a 18 18 0 1 0 0 24 z"/>
                    <path d="M 70 60 a 22 22 0 0 1 44 0 v 28 h -10 v -4 a 18 18 0 0 1 -34 -2 c 0 -10 8 -16 18 -18 l 16 -3 v -1 a 12 12 0 0 0 -24 0 z M 80 78 a 8 8 0 0 0 16 0 v -4 l -12 2 c -3 0.6 -4 1.6 -4 2 z" fillRule="evenodd"/>
                    <rect x="124" y="40" width="10" height="48"/>
                    <circle cx="129" cy="28" r="6"/>
                    <path d="M 144 40 v 48 h 10 v -22 c 0 -10 6 -16 16 -16 v -10 c -7 0 -12 3 -16 8 v -8 z"/>
                    <path d="M 178 40 v 48 h 10 v -24 a 12 12 0 0 1 24 0 v 14 h 10 v -34 a 22 22 0 0 0 -34 -8 v -4 z"/>
                    <rect x="212" y="20" width="10" height="40"/>
                  </g>
                  <circle cx="217" cy="10" r="6" fill="#C4923D"/>
                </svg>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] font-medium tracking-[0.14em] text-stone-gray uppercase mb-2">들어올린 'n'</p>
                  <p className="text-caption text-ink leading-[1.7]">
                    워드마크 <em className="not-italic font-medium">cairn</em>은 모두 소문자다.
                    마지막 글자 <span className="font-medium">'n'</span>의 우측 줄기가 x-height 위로 솟아올라
                    산길의 표식(돌무더기) 형태를 만들고, 그 끝에 <strong className="font-medium text-lantern-amber">Amber</strong> 점이 얹힌다.
                    마크의 등불과 같은 위치, 같은 색—하나의 이야기가 글자 속에도 흐른다.
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-medium tracking-[0.14em] text-stone-gray uppercase mb-2">타이포그래피 철학</p>
                  <p className="text-caption text-ink leading-[1.7]">
                    Regular(400)과 Medium(500) 두 웨이트만 허용한다.
                    Bold는 사용하지 않는다. 대문자보다 소문자 우선.
                    크고 굵은 글자로 주목을 강요하지 않고,
                    차분하고 단단한 어조로 신뢰를 쌓는다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* §03 — Trail at Dawn 팔레트 의미 */}
          <div className="mb-10">
            <p className="text-[10px] font-medium tracking-[0.14em] text-stone-gray uppercase mb-3">§ 03 · Color — Trail at Dawn</p>
            <p className="text-caption text-stone-gray leading-[1.7] mb-6">
              팔레트 이름 <em className="not-italic font-medium text-ink">Trail at Dawn</em>은 새벽 안개 속 산길에서 왔다.
              어둡고 단단한 땅, 안개에 젖은 돌, 아직 밝지 않은 하늘 사이로 한 줄기 등불 빛.
              색은 은유다—Cairn이 존재하는 세계의 온도가 팔레트로 담겼다.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                {
                  name: "Slate Charcoal",
                  alias: "Ink",
                  hex: "#2C3330",
                  bg: "bg-ink",
                  meaning: "차분하고 단단한 바탕. 본문·아이콘의 기본색.",
                },
                {
                  name: "Stone Gray",
                  alias: "Stone",
                  hex: "#5B6660",
                  bg: "bg-stone-gray",
                  meaning: "안개 낀 산길의 돌. 보조 텍스트·테두리.",
                },
                {
                  name: "Lantern Amber",
                  alias: "Amber",
                  hex: "#C4923D",
                  bg: "bg-lantern-amber",
                  meaning: "등불. CTA와 강조에만 제한 사용—2% 비율.",
                },
                {
                  name: "Misty Cream",
                  alias: "Cream",
                  hex: "#EFE7D5",
                  bg: "bg-cream",
                  meaning: "새벽 안개빛 배경. 전체 서피스의 기본.",
                  border: "border border-stone-30",
                },
              ].map((color) => (
                <div key={color.hex} className={`rounded-xl overflow-hidden ${color.border ?? ""}`}>
                  <div className={`${color.bg} h-16`} />
                  <div className="bg-stone-10 px-3 py-3 border border-t-0 border-stone-30 rounded-b-xl">
                    <p className="text-[11px] font-medium text-ink">{color.name}</p>
                    <p className="text-[10px] text-stone-gray mt-0.5">{color.alias} · {color.hex}</p>
                    <p className="text-[11px] text-stone-gray leading-normal mt-1.5">{color.meaning}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* §04 — 사용 원칙 */}
          <div>
            <p className="text-[10px] font-medium tracking-[0.14em] text-stone-gray uppercase mb-3">§ 04 · Usage — 사용하지 않는 것들</p>
            <p className="text-caption text-stone-gray leading-[1.7] mb-5">
              마크의 비례·색·방향은 임의로 변경하지 않는다.
              등불을 분리하거나 마크 위에 다른 그래픽을 겹치지 않는다.
              회전·기울임·외곽선·그림자는 모두 금지한다.
            </p>
            <div className="grid sm:grid-cols-4 gap-px bg-stone-30 border border-stone-30 rounded-xl overflow-hidden">
              {[
                { label: "회전 금지", desc: "Rotate" },
                { label: "비율 변경 금지", desc: "Squash" },
                { label: "팔레트 외 색 금지", desc: "Off-palette" },
                { label: "그림자·외곽선 금지", desc: "Drop-shadow" },
              ].map((rule) => (
                <div key={rule.label} className="bg-cream flex flex-col items-center justify-center gap-2 py-7 px-4 text-center relative">
                  <span className="absolute top-3 right-3 w-4 h-4 rounded-full bg-ink flex items-center justify-center text-cream text-[9px]">
                    ×
                  </span>
                  <p className="text-[12px] font-medium text-ink">{rule.label}</p>
                  <p className="text-[10px] text-stone-gray">{rule.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
        <h2 className="text-h2 font-medium text-ink mb-4">
          함께 걷겠습니다.
        </h2>
        <p className="text-[15px] text-stone-gray mb-8">
          한 번에 한 돌씩, 끊기지 않게.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/signup"
            className="inline-flex items-center px-6 py-3 rounded-lg bg-lantern-amber text-ink text-[15px] font-medium hover:opacity-90 transition-opacity duration-240"
          >
            시작하기 →
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 rounded-lg border border-stone-30 text-ink text-[15px] font-medium hover:border-stone-gray transition-colors duration-240"
          >
            문의하기
          </Link>
        </div>
      </section>
    </div>
  );
}
