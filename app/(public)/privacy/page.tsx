import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "Cairn 서비스의 개인정보 수집·이용·보관 방침을 안내합니다.",
};

const EFFECTIVE_DATE = "2026년 5월 1일";
const COMPANY_NAME = "케언 주식회사";
const COMPANY_REG = "000-00-00000";
const REP_NAME = "OOO";
const ADDRESS = "서울특별시 OO구 OO로 00";
const PRIVACY_EMAIL = "privacy@cairn.kr";

// 위계: section > paragraph(text) | subgroup(subtitle+items) | table | contact
type Paragraph = { type: "text"; text: string };
type SubGroup = { type: "sub"; subtitle: string; items: string[] };
type TableBlock = {
  type: "table";
  headers: string[];
  rows: string[][];
  note?: string;
};
type ContactBlock = {
  type: "contact";
  rows: { label: string; value: string; href?: string }[];
};

type Block = Paragraph | SubGroup | TableBlock | ContactBlock;

interface Section {
  num: string;
  title: string;
  blocks: Block[];
}

const SECTIONS: Section[] = [
  {
    num: "제1조",
    title: "수집하는 개인정보 항목",
    blocks: [
      {
        type: "sub",
        subtitle: "① 회원 가입 시",
        items: [
          "필수 항목: 이메일 주소, 비밀번호(암호화 저장), 이름(닉네임), 역할(보호자·당사자·전문가·활동지원사)",
          "선택 항목: 프로필 사진",
        ],
      },
      {
        type: "sub",
        subtitle: "② 서비스 이용 중 자동 수집",
        items: [
          "접속 IP 주소, 쿠키, 브라우저 유형, 운영체제, 방문 일시, 서비스 이용 기록",
          "기기 식별자(모바일 앱 이용 시)",
        ],
      },
      {
        type: "sub",
        subtitle: "③ 생애주기 기록 입력 시 (이용자 직접 입력, 선택)",
        items: [
          "건강·의료 정보(복약 기록, 진단명 등)",
          "복지 급여 수급 정보",
          "일상·감정 기록(사진, 음성, 영상 포함)",
        ],
      },
      {
        type: "sub",
        subtitle: "④ 문의·파트너십 신청 시",
        items: ["성명, 이메일 주소, 소속기관, 문의 내용"],
      },
    ],
  },
  {
    num: "제2조",
    title: "개인정보의 수집·이용 목적",
    blocks: [
      {
        type: "text",
        text: "회사는 수집한 개인정보를 다음의 목적을 위해 이용합니다.",
      },
      {
        type: "sub",
        subtitle: "",
        items: [
          "① 회원 식별 및 서비스 제공",
          "② 생애주기 기록의 연속 관리 및 기관 간 공유(당사자·보호자 동의 기반)",
          "③ 맞춤형 복지 서비스 추천",
          "④ 공지사항 전달 및 민원 처리",
          "⑤ 서비스 품질 개선 및 신규 서비스 개발",
          "⑥ 법령 준수(개인정보보호법, 의료법 관련 사항)",
        ],
      },
    ],
  },
  {
    num: "제3조",
    title: "개인정보의 보유 및 이용 기간",
    blocks: [
      {
        type: "text",
        text: "회사는 개인정보 수집·이용 목적이 달성된 후에는 해당 정보를 지체 없이 파기합니다. 단, 관계 법령의 규정에 의하여 보존할 필요가 있는 경우 아래 기간 동안 보관합니다.",
      },
      {
        type: "table",
        headers: ["보존 항목", "보존 기간", "근거 법령"],
        rows: [
          ["회원 정보", "탈퇴 후 30일", "내부 방침 (분쟁 대비)"],
          ["서비스 이용 기록, 접속 로그", "3개월", "통신비밀보호법"],
          ["전자상거래 기록 (결제 정보)", "5년", "전자상거래법"],
          ["소비자 불만·분쟁 기록", "3년", "전자상거래법"],
          ["의료·건강 민감 정보", "동의 철회 즉시 파기", "개인정보보호법"],
        ],
      },
    ],
  },
  {
    num: "제4조",
    title: "개인정보의 제3자 제공",
    blocks: [
      {
        type: "text",
        text: "회사는 원칙적으로 이용자의 개인정보를 외부에 제공하지 않습니다. 다만, 아래의 경우에는 예외로 합니다.",
      },
      {
        type: "sub",
        subtitle: "",
        items: [
          "① 이용자가 사전에 명시적 동의를 한 경우",
          "② 법령의 규정에 의한 경우 또는 수사 목적으로 법령에 정해진 절차에 따라 요청이 있는 경우",
          "③ 기관 서비스 이용 시, 당사자·보호자가 동의한 범위 내에서 해당 기관의 사회복지사·전문가에게 정보가 공유되는 경우. 이 경우 수신 기관, 제공 항목, 이용 목적을 별도로 고지하고 동의를 받습니다.",
        ],
      },
    ],
  },
  {
    num: "제5조",
    title: "개인정보 처리의 위탁",
    blocks: [
      {
        type: "text",
        text: "회사는 원활한 서비스 제공을 위해 다음과 같이 개인정보 처리 업무를 외부 전문업체에 위탁하고 있습니다.",
      },
      {
        type: "table",
        headers: ["위탁 업무", "수탁 업체", "위탁 기간"],
        rows: [
          ["이메일 발송", "Amazon SES (AWS)", "서비스 운영 기간"],
          ["서버 인프라·데이터 저장", "Amazon Web Services (AWS)", "서비스 운영 기간"],
          ["결제 처리", "토스페이먼츠", "서비스 운영 기간"],
        ],
        note:
          "위탁 계약 시 개인정보 보호 관련 법규의 준수, 개인정보에 관한 비밀 유지, 제3자 제공 금지 및 사고 시의 책임 부담 등을 계약서에 명시하고 있습니다.",
      },
    ],
  },
  {
    num: "제6조",
    title: "이용자의 권리 및 행사 방법",
    blocks: [
      {
        type: "text",
        text: "이용자는 개인정보주체로서 언제든지 다음과 같은 권리를 행사할 수 있습니다.",
      },
      {
        type: "sub",
        subtitle: "",
        items: [
          "① 개인정보 열람 요구",
          "② 오류 등이 있을 경우 정정 요구",
          "③ 삭제 요구",
          "④ 처리 정지 요구",
        ],
      },
      {
        type: "text",
        text: "권리 행사는 서비스 내 '마이페이지 → 개인정보 관리'에서 직접 하거나, privacy@cairn.kr로 서면 요청하실 수 있습니다. 만 14세 미만 아동의 경우 법정 대리인의 동의를 받으며, 대리인을 통한 권리 행사 시 위임장을 제출하셔야 합니다.",
      },
    ],
  },
  {
    num: "제7조",
    title: "개인정보의 파기 절차 및 방법",
    blocks: [
      {
        type: "text",
        text: "회사는 개인정보 보유 기간의 경과, 처리 목적 달성 등 개인정보가 불필요하게 되었을 때에는 지체 없이(30일 이내) 해당 개인정보를 파기합니다.",
      },
      {
        type: "sub",
        subtitle: "파기 방법",
        items: [
          "전자적 파일: 기록을 재생할 수 없는 기술적 방법(로우레벨 포맷)으로 영구 삭제",
          "종이 문서: 분쇄기를 이용하거나 소각 처리",
        ],
      },
    ],
  },
  {
    num: "제8조",
    title: "개인정보의 안전성 확보 조치",
    blocks: [
      {
        type: "text",
        text: "회사는 개인정보보호법 제29조에 따라 다음과 같이 안전성 확보에 필요한 기술적·관리적·물리적 조치를 취하고 있습니다.",
      },
      {
        type: "sub",
        subtitle: "① 관리적 조치",
        items: [
          "개인정보 취급 직원 최소화 및 전담 담당자 지정",
          "정기적 보안 교육 실시",
        ],
      },
      {
        type: "sub",
        subtitle: "② 기술적 조치",
        items: [
          "개인정보 암호화(AES-256), 접속 기록 보관 및 위변조 방지",
          "SSL/TLS 통신 암호화",
          "민감 정보(건강·의료 기록) 별도 암호화 저장, 접근 권한 최소화",
        ],
      },
      {
        type: "sub",
        subtitle: "③ 물리적 조치",
        items: [
          "전산실 및 자료 보관실 출입 통제",
        ],
      },
    ],
  },
  {
    num: "제9조",
    title: "쿠키의 운영 및 거부 방법",
    blocks: [
      {
        type: "text",
        text: "회사는 이용자에게 맞춤형 서비스를 제공하기 위해 쿠키(cookie)를 사용합니다. 쿠키는 브라우저 종료 시 소멸되는 세션 쿠키와 일정 기간 보존되는 지속 쿠키로 구분됩니다.",
      },
      {
        type: "text",
        text: "이용자는 브라우저 설정을 통해 쿠키 허용·거부를 선택할 수 있습니다. 다만, 쿠키 거부 시 로그인이 필요한 일부 서비스 이용이 제한될 수 있습니다.",
      },
      {
        type: "sub",
        subtitle: "설정 경로 (예시)",
        items: [
          "Chrome: 설정 → 개인정보 및 보안 → 쿠키 및 기타 사이트 데이터",
          "Safari: 환경설정 → 개인정보 보호 → 쿠키 및 웹 사이트 데이터",
        ],
      },
    ],
  },
  {
    num: "제10조",
    title: "개인정보 보호책임자",
    blocks: [
      {
        type: "text",
        text: "회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 이용자의 개인정보 관련 불만 처리 및 피해 구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.",
      },
      {
        type: "contact",
        rows: [
          { label: "직책", value: "개인정보 보호책임자" },
          { label: "소속", value: "기술팀" },
          { label: "이메일", value: PRIVACY_EMAIL, href: `mailto:${PRIVACY_EMAIL}` },
          { label: "응답 기한", value: "영업일 3일 이내" },
        ],
      },
    ],
  },
  {
    num: "제11조",
    title: "권익 침해 구제 방법",
    blocks: [
      {
        type: "text",
        text: "이용자는 개인정보침해로 인한 피해를 구제받기 위하여 개인정보분쟁조정위원회, 한국인터넷진흥원 개인정보침해신고센터 등에 분쟁 해결이나 상담 등을 신청할 수 있습니다.",
      },
      {
        type: "table",
        headers: ["기관", "연락처", "홈페이지"],
        rows: [
          ["개인정보침해신고센터", "국번 없이 118", "privacy.kisa.or.kr"],
          ["개인정보분쟁조정위원회", "1833-6972", "www.kopico.go.kr"],
          ["불법스팸대응센터", "국번 없이 118", "spam.kisa.or.kr"],
          ["경찰청 사이버수사국", "182", "ecrm.cyber.go.kr"],
        ],
      },
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-cream min-h-screen">

      {/* 문서 헤더 — 법령 자료 톤: 압축된 상하 여백 */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 pb-6">
        <p className="text-[11px] font-medium tracking-[0.12em] text-stone-gray uppercase mb-4">
          Cairn · Legal Documents
        </p>
        <h1 className="text-[26px] font-medium text-ink tracking-[-0.01em] mb-5">
          개인정보처리방침
        </h1>
        <div className="border border-stone-30 rounded-lg px-5 py-3 bg-stone-10/60">
          <div className="grid grid-cols-[6rem_1fr] text-[12.5px] gap-y-1">
            <span className="text-stone-gray">시행일</span>
            <span className="text-ink">{EFFECTIVE_DATE}</span>
            <span className="text-stone-gray">회사명</span>
            <span className="text-ink">{COMPANY_NAME}</span>
            <span className="text-stone-gray">사업자번호</span>
            <span className="text-ink">{COMPANY_REG}</span>
            <span className="text-stone-gray">대표이사</span>
            <span className="text-ink">{REP_NAME}</span>
            <span className="text-stone-gray">소재지</span>
            <span className="text-ink">{ADDRESS}</span>
            <span className="text-stone-gray">문의</span>
            <a href={`mailto:${PRIVACY_EMAIL}`} className="text-ink hover:underline underline-offset-2">
              {PRIVACY_EMAIL}
            </a>
          </div>
        </div>
      </div>

      {/* 본문 — 법령 위계: 제N조(제목) 인라인 헤더 + 들여쓰기 */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16 space-y-0">
        {SECTIONS.map((section, si) => (
          <article
            key={section.num}
            className={[
              "py-4",
              si < SECTIONS.length - 1 ? "border-b border-stone-30/70" : "",
            ].join(" ")}
          >
            {/* 조 제목 — 인라인 (제1조·항목 형태) */}
            <h2 className="text-[14.5px] font-medium text-ink mb-2 tracking-[-0.005em]">
              <span className="text-stone-gray font-normal">{section.num}</span>
              <span className="mx-1 text-stone-30">·</span>
              {section.title}
            </h2>

            {/* 블록 렌더링 */}
            <div className="space-y-2">
              {section.blocks.map((block, bi) => {
                if (block.type === "text") {
                  return (
                    <p
                      key={bi}
                      className="text-[13.5px] text-stone-gray leading-[1.65] tracking-[0.005em]"
                    >
                      {block.text}
                    </p>
                  );
                }

                if (block.type === "sub") {
                  return (
                    <div key={bi} className="space-y-1">
                      {block.subtitle && (
                        <p className="text-[12.5px] font-medium text-ink mt-1">
                          {block.subtitle}
                        </p>
                      )}
                      <ul className="space-y-1 pl-4">
                        {block.items.map((item, ii) => (
                          <li
                            key={ii}
                            className="flex gap-2 text-[13.5px] text-stone-gray leading-[1.6]"
                          >
                            <span className="shrink-0 text-stone-30 select-none mt-[3px] text-[10px]">▪</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                }

                if (block.type === "table") {
                  return (
                    <div key={bi} className="space-y-2">
                      <div className="overflow-x-auto rounded-lg border border-stone-30">
                        <table className="w-full text-[13px] border-collapse">
                          <thead>
                            <tr className="border-b border-stone-30">
                              {block.headers.map((h) => (
                                <th
                                  key={h}
                                  className="text-left px-4 py-2.5 text-[11.5px] font-medium text-stone-gray tracking-[0.04em] uppercase bg-stone-10"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {block.rows.map((row, ri) => (
                              <tr
                                key={ri}
                                className="border-b border-stone-30 last:border-b-0"
                              >
                                {row.map((cell, ci) => (
                                  <td
                                    key={ci}
                                    className={[
                                      "px-4 py-2.5 leading-[1.55]",
                                      ci === 0
                                        ? "text-ink font-medium text-[13px]"
                                        : "text-stone-gray text-[13px]",
                                    ].join(" ")}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {block.note && (
                        <p className="text-[12.5px] text-stone-gray leading-[1.55] pl-1">
                          * {block.note}
                        </p>
                      )}
                    </div>
                  );
                }

                if (block.type === "contact") {
                  return (
                    <div
                      key={bi}
                      className="border border-stone-30 rounded-xl overflow-hidden"
                    >
                      {block.rows.map((row, ri) => (
                        <div
                          key={ri}
                          className={[
                            "grid grid-cols-[6rem_1fr] px-4 py-2.5 text-[13px]",
                            ri < block.rows.length - 1 ? "border-b border-stone-30" : "",
                            ri % 2 === 0 ? "bg-cream" : "bg-stone-10/40",
                          ].join(" ")}
                        >
                          <span className="text-stone-gray">{row.label}</span>
                          {row.href ? (
                            <a
                              href={row.href}
                              className="text-ink hover:underline underline-offset-2"
                            >
                              {row.value}
                            </a>
                          ) : (
                            <span className="text-ink">{row.value}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  );
                }

                return null;
              })}
            </div>
          </article>
        ))}

        {/* 개정 이력 */}
        <article className="py-4 border-t border-stone-30/70">
          <h2 className="text-[14.5px] font-medium text-ink mb-3 tracking-[-0.005em]">
            <span className="text-stone-gray font-normal">부칙</span>
            <span className="mx-1 text-stone-30">·</span>
            개정 이력
          </h2>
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
                  <td className="px-4 py-2.5 text-ink font-medium">v1.0</td>
                  <td className="px-4 py-2.5 text-stone-gray">{EFFECTIVE_DATE}</td>
                  <td className="px-4 py-2.5 text-stone-gray">최초 제정</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        {/* 하단 링크 */}
        <div className="pt-6 border-t border-stone-30 flex flex-wrap gap-6">
          <Link
            href="/terms"
            className="text-[13.5px] text-stone-gray hover:text-ink transition-colors duration-240"
          >
            이용약관 →
          </Link>
          <a
            href={`mailto:${PRIVACY_EMAIL}?subject=${encodeURIComponent("[Cairn] 개인정보 관련 문의")}`}
            className="text-[13.5px] text-stone-gray hover:text-ink transition-colors duration-240"
          >
            개인정보 관련 문의 ({PRIVACY_EMAIL}) →
          </a>
        </div>
      </div>
    </div>
  );
}
