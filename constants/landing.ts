export const FOUR_STONES = [
  {
    id: "trust" as const,
    valueEn: "TRUST",
    valueKo: "신뢰",
    description:
      "의료·민감 정보를 다루는 만큼 보안과 윤리를 최우선으로 합니다.",
  },
  {
    id: "continuity" as const,
    valueEn: "CONTINUITY",
    valueKo: "연속성",
    description:
      "파편화된 기록을 생애주기 6단계에 걸쳐 중단 없이 잇습니다.",
  },
  {
    id: "community" as const,
    valueEn: "COMMUNITY",
    valueKo: "연대",
    description:
      "한 가족의 경험은 공동체의 자산입니다. 우리는 서로의 이정표가 됩니다.",
  },
  {
    id: "agency" as const,
    valueEn: "AGENCY",
    valueKo: "자기결정",
    description:
      "정보와 기록으로 당사자가 자신의 삶을 스스로 선택하고 결정할 수 있도록 돕습니다.",
  },
] as const;

export type AudienceKey = "guardian" | "person" | "professional" | "support-worker";

export const AUDIENCE_COPY: Record<
  AudienceKey,
  {
    label: string;
    headline: string;
    description: string;
    cta: string;
    testimonial: { name: string; age: number; quote: string };
  }
> = {
  guardian: {
    label: "보호자",
    headline: '"매번 처음부터 설명하지 않아도 되는 곳."',
    description:
      "한 번 기록하면 다음 기관에도 이어집니다. 복약, 병력, 개인교육계획(IEP), 급여 내역까지 한 곳에서 이어집니다.",
    cta: "보호자로 시작하기",
    testimonial: {
      name: "김미영",
      age: 52,
      quote: "22년 돌봄의 기록이 이제 한 앱에 있어요.",
    },
  },
  person: {
    label: "당사자",
    headline: '"내 길은 내가 표시합니다."',
    description:
      "이모지와 내 사진으로 오늘 기분을 기록하고, 내가 좋아하는 복지 프로그램을 찾아보세요.",
    cta: "당사자로 시작하기",
    testimonial: {
      name: "이민준",
      age: 22,
      quote: "저도 제 이야기를 할 수 있어요.",
    },
  },
  professional: {
    label: "전문가",
    headline: '"한 명의 이용자, 한 화면에서."',
    description:
      "동의 기반 통합 뷰로 케이스를 빠르게 파악하고, IEP를 함께 작성하세요.",
    cta: "전문가로 시작하기",
    testimonial: {
      name: "이수진",
      age: 34,
      quote: "12명 케이스를 하나의 앱으로 관리해요.",
    },
  },
  "support-worker": {
    label: "활동지원사",
    headline: '"30초 안에 기록하고, 바로 현장으로."',
    description:
      "음성 메모로 행동로그를 빠르게 남기고, QR 응급카드로 필요한 정보를 즉시 확인하세요.",
    cta: "활동지원사로 시작하기",
    testimonial: {
      name: "장현수",
      age: 28,
      quote: "현장에서 한 손으로도 기록할 수 있어요.",
    },
  },
};

export const AUDIENCE_KEYS = Object.keys(AUDIENCE_COPY) as AudienceKey[];

export const FEATURES = [
  {
    id: "lifelog",
    title: "생애주기 연속 기록",
    description:
      "영유아기부터 성인기까지, 사진·음성·영상으로 단 하나의 타임라인.",
  },
  {
    id: "matching",
    title: "AI 맞춤 복지 매칭",
    description:
      "당사자 프로파일에 맞는 복지 급여와 프로그램을 추천합니다.",
  },
  {
    id: "community",
    title: "자조모임 커뮤니티",
    description: "먼저 걸은 가족과 연결되고, 경험을 나눕니다.",
  },
  {
    id: "qr",
    title: "QR 응급카드",
    description: "계정 없이 3초 안에 응급 정보를 확인할 수 있습니다.",
  },
] as const;

export const PRICING = {
  free: {
    name: "무료",
    price: "0원",
    priceDetail: "계속 무료",
    features: [
      "복약·기분 기록 무제한",
      "기본 복지 추천 5건",
      "커뮤니티 읽기",
      "활동지원사·복지사 무제한 무료",
    ],
    cta: "무료로 시작하기",
    href: "/signup",
    featured: false,
  },
  personal: {
    name: "개인",
    price: "₩9,900",
    priceDetail: "월",
    features: [
      "모든 기록 무제한",
      "AI 완전 개인화",
      "커뮤니티 모임 개설",
      "PDF 무제한",
    ],
    cta: "14일 무료 체험",
    href: "/signup",
    featured: true,
  },
  institution: {
    name: "기관",
    price: "₩50,000",
    priceDetail: "월",
    priceNote: "이용자 5명 기준 · 추가 1인 ₩8,000",
    features: [
      "전문가 계정 포함",
      "기관 관리 포털",
      "당사자 단체 이용",
      "위수탁 계약",
    ],
    cta: "도입 문의하기",
    href: "/contact",
    featured: false,
  },
} as const;

export const NAV_LINKS = [
  { label: "소개", href: "/#brand-story" },
  { label: "기능", href: "/#features" },
  { label: "요금", href: "/#pricing" },
  { label: "파트너십", href: "/#partners" },
] as const;

export const PARTNERS = [
  {
    type: "B2B",
    category: "복지기관 · 특수학교",
    headline: "기관 전체를 위한 통합 관리",
    description:
      "이용인 프로파일, IEP 공동 작성, 케이스 기록을 한 플랫폼에서. 사회복지사·특수교사·치료사가 함께 사용하는 기관 전용 워크스페이스.",
    bullets: [
      "이용인 통합 프로파일 + 동의 기반 가족 연동",
      "IEP·치료 계획 공동 작성·열람 권한 관리",
      "위수탁 계약 + 데이터 반환·삭제 정책 보장",
    ],
    cta: "파일럿 신청하기",
    href: "/contact",
  },
  {
    type: "B2G",
    category: "지자체 · 공공기관",
    headline: "공공 데이터와 연계된 복지 전달 체계",
    description:
      "장애인 복지 급여 연계, 전환기 지원 데이터 모니터링, 지역 내 서비스 접근성 분석. 정책 근거를 만드는 데이터 파트너십.",
    bullets: [
      "장애인 복지카드 · 활동지원서비스 결제 내역",
      "발달재활서비스 바우처 · 지역 자원 매칭",
      "전환기(학령~성인) 지원 정책 효과 모니터링",
    ],
    cta: "파트너십 문의",
    href: "/contact",
  },
] as const;

export const FOOTER_LINKS = {
  서비스: [
    { label: "기능 소개", href: "/#features" },
    { label: "요금제", href: "/#pricing" },
    { label: "파트너십", href: "/#partners" },
  ],
  회사: [
    { label: "브랜드 소개", href: "/about" },
    { label: "문의하기", href: "/contact" },
  ],
  정책: [
    { label: "개인정보처리방침", href: "/privacy" },
    { label: "이용약관", href: "/terms" },
  ],
} as const;

export const MANIFESTO_PARAGRAPHS = [
  "우리는 믿습니다.",
  "어떤 가족도 같은 길을 처음부터 다시 헤매서는 안 된다는 것을.",
  "한 사람의 막막함은 다른 사람의 지혜가 될 수 있다는 것을.",
  "작은 돌 하나가 누군가에게는 등대가 된다는 것을.",
  "우리는 길을 만들지 않습니다.",
  "길은 이미 그곳에 있었습니다.",
  "우리는 다만, 먼저 걸은 사람의 표식을 다음 사람에게 전할 뿐입니다.",
  "한 번에 한 돌씩. 한 가족씩. 끊기지 않는 길로.",
] as const;
