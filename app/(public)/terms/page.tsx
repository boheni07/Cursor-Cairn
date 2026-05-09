import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "이용약관",
  description: "Cairn 서비스 이용약관을 안내합니다.",
};

const EFFECTIVE_DATE = "2026년 5월 1일";
const COMPANY_NAME = "케언 주식회사";
const SERVICE_NAME = "Cairn(케언)";

// 위계: section > clause(항) > sub-items(호)
type TextClause = { type: "text"; text: string };
type SubClause = { type: "sub"; items: string[] };

type Clause = TextClause | SubClause;

interface Section {
  num: string;
  title: string;
  clauses: Clause[];
}

const SECTIONS: Section[] = [
  {
    num: "제1조",
    title: "목적",
    clauses: [
      {
        type: "text",
        text: `본 약관은 ${COMPANY_NAME}(이하 "회사")이 제공하는 ${SERVICE_NAME} 서비스(이하 "서비스")의 이용과 관련하여 회사와 이용자 간의 권리·의무 및 책임 사항, 서비스 이용 조건 및 절차 등 기본적인 사항을 규정함을 목적으로 합니다.`,
      },
    ],
  },
  {
    num: "제2조",
    title: "정의",
    clauses: [
      {
        type: "text",
        text: '본 약관에서 사용하는 용어의 정의는 다음과 같습니다.',
      },
      {
        type: "sub",
        items: [
          `① "서비스"란 회사가 제공하는 지적장애 가족 생애주기 기록·복지 매칭·커뮤니티 플랫폼 및 관련 부가 서비스 일체를 의미합니다.`,
          `② "이용자"란 본 약관에 동의하고 회사가 제공하는 서비스를 이용하는 회원 및 비회원을 의미합니다.`,
          `③ "회원"이란 회사에 개인정보를 제공하여 회원 등록을 한 자로, 서비스를 지속적으로 이용할 수 있는 자를 의미합니다.`,
          `④ "당사자"란 지적장애를 가진 서비스 이용 당사자 본인을 의미합니다.`,
          `⑤ "보호자"란 당사자의 부모, 법정 대리인 또는 주 돌봄 제공자를 의미합니다.`,
          `⑥ "콘텐츠"란 이용자가 서비스에 게시·등록한 기록, 사진, 음성, 영상, 텍스트 등 모든 정보를 의미합니다.`,
        ],
      },
    ],
  },
  {
    num: "제3조",
    title: "약관의 게시 및 개정",
    clauses: [
      {
        type: "text",
        text: "회사는 본 약관의 내용을 이용자가 알 수 있도록 서비스 초기 화면 또는 연결 화면에 게시합니다.",
      },
      {
        type: "text",
        text: "회사는 관련 법령을 위반하지 않는 범위에서 본 약관을 개정할 수 있습니다. 약관을 개정할 경우 적용 일자 및 개정 사유를 명시하여 현행 약관과 함께 서비스 내 공지 화면에 적용 일자 7일 전부터 공지합니다. 다만 이용자에게 불리한 내용의 변경은 30일 전에 공지합니다.",
      },
      {
        type: "text",
        text: "이용자가 개정 약관에 동의하지 않는 경우 서비스 이용을 중단하고 회원 탈퇴를 할 수 있습니다. 개정 약관 적용일 이후에도 서비스를 계속 이용할 경우 개정 약관에 동의한 것으로 봅니다.",
      },
    ],
  },
  {
    num: "제4조",
    title: "이용계약의 체결",
    clauses: [
      {
        type: "text",
        text: "이용계약은 이용자가 본 약관 및 개인정보처리방침에 동의하고 회원 가입 신청을 완료한 후, 회사가 이를 승낙함으로써 체결됩니다.",
      },
      {
        type: "text",
        text: "회사는 다음 각 호에 해당하는 신청에 대하여 승낙하지 않거나 사후 이용계약을 해지할 수 있습니다.",
      },
      {
        type: "sub",
        items: [
          "① 타인의 명의를 도용하거나 허위 정보를 기재한 경우",
          "② 만 14세 미만인 경우(법정 대리인 동의 절차를 거치지 않은 경우)",
          "③ 서비스 운영을 방해하거나 불법적으로 이용한 이력이 있는 경우",
          "④ 기타 관련 법령에 위반되거나 회사 정책상 승낙이 부적절하다고 판단되는 경우",
        ],
      },
    ],
  },
  {
    num: "제5조",
    title: "서비스의 제공",
    clauses: [
      {
        type: "text",
        text: "회사는 다음의 서비스를 제공합니다.",
      },
      {
        type: "sub",
        items: [
          "① 생애주기 연속 기록 서비스 (생애주기 6단계 타임라인, 사진·음성·영상 기록)",
          "② AI 맞춤 복지 서비스 추천 및 매칭",
          "③ 자조모임 커뮤니티 서비스",
          "④ QR 응급카드 서비스",
          "⑤ 기관·전문가 연계 서비스 (기관 이용 시)",
          "⑥ 기타 회사가 추가로 개발하거나 제휴를 통해 제공하는 서비스",
        ],
      },
      {
        type: "text",
        text: "서비스는 연중무휴, 1일 24시간 제공함을 원칙으로 합니다. 다만, 시스템 점검·기계 고장 등 부득이한 경우 서비스 제공을 일시 중단할 수 있으며, 이 경우 사전 또는 사후에 공지합니다.",
      },
    ],
  },
  {
    num: "제6조",
    title: "서비스의 변경 및 중단",
    clauses: [
      {
        type: "text",
        text: "회사는 운영상·기술상의 필요에 따라 서비스의 전부 또는 일부를 변경할 수 있으며, 변경 전 사전에 공지합니다.",
      },
      {
        type: "text",
        text: "무료로 제공되는 서비스는 사업 계획의 변경, 서비스 유지의 어려움 등에 의해 회사 정책으로 수정·중단될 수 있습니다. 이 경우 회사는 이용자에게 보상하지 않습니다(무료 서비스 범위에 한함).",
      },
      {
        type: "text",
        text: "유료 서비스의 주요 변경·중단 시 회사는 30일 전에 공지하며, 미사용 유료 기간에 대한 환불 정책을 별도로 안내합니다.",
      },
    ],
  },
  {
    num: "제7조",
    title: "회원의 의무",
    clauses: [
      {
        type: "text",
        text: "이용자는 관계 법령, 본 약관의 규정, 이용 안내 및 서비스와 관련하여 공지한 주의 사항을 준수하여야 합니다.",
      },
      {
        type: "text",
        text: "이용자는 다음 각 호의 행위를 하여서는 안 됩니다.",
      },
      {
        type: "sub",
        items: [
          "① 회원 가입 신청 또는 변경 시 허위 내용 등록",
          "② 타인의 정보 도용",
          "③ 회사가 게시한 정보의 무단 변경",
          "④ 회사가 정한 정보 이외의 정보(컴퓨터 프로그램 등) 송신 또는 게시",
          "⑤ 회사와 기타 제3자의 저작권 등 지식재산권에 대한 침해",
          "⑥ 회사 및 기타 제3자의 명예를 손상시키거나 업무를 방해하는 행위",
          "⑦ 외설 또는 폭력적인 메시지·화상·음성 등의 정보를 서비스에 공개 또는 게시하는 행위",
          "⑧ 당사자(지적장애인)의 개인정보를 당사자의 동의 없이 수집·활용하는 행위",
          "⑨ 기타 불법적이거나 부당한 행위",
        ],
      },
    ],
  },
  {
    num: "제8조",
    title: "콘텐츠에 관한 권리와 책임",
    clauses: [
      {
        type: "text",
        text: "이용자가 서비스에 게시한 콘텐츠의 저작권은 해당 이용자에게 있습니다.",
      },
      {
        type: "text",
        text: "회사는 이용자가 게시한 콘텐츠를 서비스 운영·개선·홍보 목적으로 활용할 수 있습니다. 이 경우 별도 고지 후 동의를 취득합니다.",
      },
      {
        type: "text",
        text: "이용자는 타인의 권리(저작권, 개인정보, 명예 등)를 침해하는 콘텐츠를 게시해서는 안 됩니다. 이로 인한 법적 분쟁은 해당 이용자가 책임집니다.",
      },
      {
        type: "text",
        text: "당사자(지적장애인) 본인의 정보를 기록할 경우, 당사자의 자기결정권을 최우선으로 존중합니다. 보호자 권한으로 입력된 정보라도 당사자가 성인이 된 이후 수정·삭제를 요청할 권리가 있습니다.",
      },
    ],
  },
  {
    num: "제9조",
    title: "유료 서비스 및 환불",
    clauses: [
      {
        type: "text",
        text: "유료 서비스 이용 요금 및 결제 방법은 서비스 내 요금 안내 페이지에서 확인할 수 있습니다.",
      },
      {
        type: "text",
        text: "구독 서비스는 결제일 기준으로 1개월 단위로 자동 갱신됩니다. 갱신 전 서비스 내에서 구독을 취소할 수 있습니다.",
      },
      {
        type: "text",
        text: "환불 정책은 다음과 같습니다.",
      },
      {
        type: "sub",
        items: [
          "① 결제일로부터 7일 이내 이용 실적이 없는 경우: 전액 환불",
          "② 이용 실적이 있는 경우: 잔여 기간에 대한 일할 계산 환불",
          "③ 단순 변심에 의한 환불: 결제 후 7일 이내에 한하여 가능",
        ],
      },
    ],
  },
  {
    num: "제10조",
    title: "서비스 이용 제한",
    clauses: [
      {
        type: "text",
        text: "회사는 이용자가 본 약관의 의무를 위반하거나 서비스의 정상적인 운영을 방해한 경우, 경고·일시정지·영구이용정지 등으로 서비스 이용을 단계적으로 제한할 수 있습니다.",
      },
      {
        type: "text",
        text: "이용자는 본 조에 따른 이용 제한에 대해 회사가 정한 절차에 따라 이의를 신청할 수 있습니다.",
      },
    ],
  },
  {
    num: "제11조",
    title: "책임의 한계",
    clauses: [
      {
        type: "text",
        text: "회사는 천재지변 또는 이에 준하는 불가항력으로 인하여 서비스를 제공할 수 없는 경우 서비스 제공에 관한 책임이 면제됩니다.",
      },
      {
        type: "text",
        text: "회사는 이용자의 귀책 사유로 인한 서비스 이용 장애에 대하여 책임을 지지 않습니다.",
      },
      {
        type: "text",
        text: "회사는 이용자가 서비스를 이용하여 기대하는 수익을 상실한 것에 대하여 책임을 지지 않습니다.",
      },
      {
        type: "text",
        text: "서비스 내 제공되는 복지 정보·추천은 참고 자료로만 활용하시기 바랍니다. 구체적인 복지 결정은 관련 기관 전문가와 상담하시기 바랍니다.",
      },
    ],
  },
  {
    num: "제12조",
    title: "준거법 및 재판 관할",
    clauses: [
      {
        type: "text",
        text: "본 약관은 대한민국 법률에 따라 해석됩니다.",
      },
      {
        type: "text",
        text: "서비스 이용과 관련하여 회사와 이용자 간에 분쟁이 발생한 경우, 회사의 본사 소재지를 관할하는 법원을 전속 관할 법원으로 합니다.",
      },
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="bg-cream min-h-screen">

      {/* 문서 헤더 */}
      <div className="max-w-[720px] mx-auto px-4 sm:px-10 pt-20 pb-12">
        <p className="text-[11px] font-medium tracking-[0.12em] text-stone-gray uppercase mb-8">
          Cairn · Legal Documents
        </p>
        <h1 className="text-[30px] font-medium text-ink tracking-[-0.01em] mb-8">
          이용약관
        </h1>
        <div className="border border-stone-30 rounded-xl p-6 space-y-2 bg-stone-10/60">
          <div className="grid grid-cols-[7rem_1fr] text-[13px] gap-y-2">
            <span className="text-stone-gray">시행일</span>
            <span className="text-ink">{EFFECTIVE_DATE}</span>
            <span className="text-stone-gray">회사명</span>
            <span className="text-ink">{COMPANY_NAME}</span>
            <span className="text-stone-gray">서비스명</span>
            <span className="text-ink">{SERVICE_NAME}</span>
          </div>
        </div>
      </div>

      {/* 본문 */}
      <div className="max-w-[720px] mx-auto px-4 sm:px-10 pb-24 space-y-0">
        {SECTIONS.map((section, si) => (
          <article
            key={section.num}
            className={[
              "py-6",
              si < SECTIONS.length - 1 ? "border-b border-stone-30" : "",
            ].join(" ")}
          >
            {/* 조 제목 */}
            <header className="mb-5">
              <p className="text-[11px] font-medium tracking-[0.1em] text-stone-gray uppercase mb-1.5">
                {section.num}
              </p>
              <h2 className="text-[19px] font-medium text-ink tracking-[-0.005em]">
                {section.title}
              </h2>
            </header>

            {/* 항·호 렌더링 */}
            <div className="space-y-3">
              {section.clauses.map((clause, ci) => {
                if (clause.type === "text") {
                  return (
                    <p
                      key={ci}
                      className="text-[14.5px] text-stone-gray leading-[1.65] tracking-[0.005em]"
                    >
                      {clause.text}
                    </p>
                  );
                }

                if (clause.type === "sub") {
                  return (
                    <ul key={ci} className="space-y-1.5 pl-1 pt-0.5">
                      {clause.items.map((item, ii) => (
                        <li
                          key={ii}
                          className="flex gap-3 text-[13.5px] text-stone-gray leading-[1.6]"
                        >
                          {/* 호 번호(①②…)를 시각적으로 분리 */}
                          <span className="shrink-0 text-stone-gray font-medium w-5 text-right select-none">
                            {item.match(/^[①②③④⑤⑥⑦⑧⑨]/)?.[0] ?? ""}
                          </span>
                          <span>
                            {item.replace(/^[①②③④⑤⑥⑦⑧⑨]\s*/, "")}
                          </span>
                        </li>
                      ))}
                    </ul>
                  );
                }

                return null;
              })}
            </div>
          </article>
        ))}

        {/* 부칙 — 개정 이력 */}
        <article className="py-6">
          <header className="mb-6">
            <p className="text-[11px] font-medium tracking-[0.1em] text-stone-gray uppercase mb-1.5">
              부칙
            </p>
            <h2 className="text-[19px] font-medium text-ink">개정 이력</h2>
          </header>
          <div className="overflow-x-auto rounded-lg border border-stone-30">
            <table className="w-full text-[13px] border-collapse">
              <thead>
                <tr className="border-b border-stone-30">
                  {["버전", "시행일", "주요 변경 내용"].map((h) => (
                    <th
                      key={h}
                      className="text-left px-5 py-3.5 text-[12px] font-medium text-stone-gray tracking-[0.04em] uppercase bg-stone-10"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-5 py-3.5 text-ink font-medium">v1.0</td>
                  <td className="px-5 py-3.5 text-stone-gray">{EFFECTIVE_DATE}</td>
                  <td className="px-5 py-3.5 text-stone-gray">최초 제정</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        {/* 하단 링크 */}
        <div className="pt-6 border-t border-stone-30 flex flex-wrap gap-6">
          <Link
            href="/privacy"
            className="text-[13.5px] text-stone-gray hover:text-ink transition-colors duration-240"
          >
            개인정보처리방침 →
          </Link>
          <Link
            href="/contact"
            className="text-[13.5px] text-stone-gray hover:text-ink transition-colors duration-240"
          >
            문의하기 →
          </Link>
        </div>
      </div>
    </div>
  );
}
