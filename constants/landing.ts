// Design Ref: §5 constants/landing.ts — 모든 섹션 카피·데이터 중앙 관리

export const FOUR_STONES = [
  {
    id: "trust" as const,
    valueEn: "TRUST",
    valueKo: "신뢰",
    description:
      "의료·민감 정보를 다루는 만큼 보안과 윤리를 최우선으로 합니다.",
    icon: "ShieldIcon",
  },
  {
    id: "continuity" as const,
    valueEn: "CONTINUITY",
    valueKo: "연속성",
    description:
      "파편화된 기록을 생애주기 6단계에 걸쳐 중단 없이 잇습니다.",
    icon: "PathIcon",
  },
  {
    id: "community" as const,
    valueEn: "COMMUNITY",
    valueKo: "연대",
    description:
      "한 가족의 경험은 공동체의 자산입니다. 우리는 서로의 이정표가 됩니다.",
    icon: "StonesIcon",
  },
  {
    id: "agency" as const,
    valueEn: "AGENCY",
    valueKo: "자기결정",
    description:
      "당사자가 자신의 삶과 길을 스스로 선택할 수 있도록 데이터로 조력합니다.",
    icon: "CompassIcon",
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
      "한 번 기록하면 다음 기관에도 이어집니다. 복약, 병력, IEP, 복지 급여를 한 곳에서.",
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
      "이모지와 내 사진으로 오늘 기분을 기록하고, 내가 좋아하는 프로그램을 찾아보세요.",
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
      "음성 메모로 행동로그를 빠르게 남기고, QR로 응급 정보를 즉시 확인하세요.",
    cta: "활동지원사로 시작하기",
    testimonial: {
      name: "장현수",
      age: 28,
      quote: "현장에서 한 손으로도 기록할 수 있어요.",
    },
  },
};

export const FEATURES = [
  {
    id: "lifelog",
    icon: "TimelineIcon",
    title: "생애주기 연속 기록",
    description:
      "영유아기부터 성인기까지, 사진·음성·영상으로 단 하나의 타임라인.",
  },
  {
    id: "matching",
    icon: "MapIcon",
    title: "AI 맞춤 복지 매칭",
    description:
      "당사자 프로파일에 맞는 복지 급여와 프로그램을 추천합니다.",
  },
  {
    id: "community",
    icon: "StonesGroupIcon",
    title: "자조모임 커뮤니티",
    description: "먼저 걸은 가족과 연결되고, 경험을 나눕니다.",
  },
  {
    id: "qr",
    icon: "QrIcon",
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
    ],
    cta: "무료로 시작하기",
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
    featured: true,
  },
  institution: {
    name: "기관",
    price: "₩50,000",
    priceDetail: "월~",
    features: [
      "전문가 계정 포함",
      "기관 관리 포털",
      "당사자 단체 이용",
      "위수탁 계약",
    ],
    cta: "도입 문의하기",
    featured: false,
  },
} as const;

export const NAV_LINKS = [
  { label: "소개", href: "#brand-story" },
  { label: "기능", href: "#features" },
  { label: "요금", href: "#pricing" },
  { label: "파트너십", href: "#partners" },
] as const;

export const MANIFESTO = `우리는 믿습니다.

어떤 가족도 같은 길을 처음부터 다시 헤매서는 안 된다는 것을.

한 사람의 막막함은 다른 사람의 지혜가 될 수 있다는 것을.

작은 돌 하나가 누군가에게는 등대가 된다는 것을.

우리는 길을 만들지 않습니다.

길은 이미 그곳에 있었습니다.

우리는 다만, 먼저 걸은 사람의 표식을 다음 사람에게 전할 뿐입니다.

한 번에 한 돌씩. 한 가족씩. 끊기지 않는 길로.`;
