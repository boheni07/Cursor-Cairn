# cairn-landing — Design Document

**Feature ID**: cairn-landing  
**작성일**: 2026-05-08  
**아키텍처**: Option C — Next.js App Router + MDX + Server Actions  
**기반**: `docs/01-plan/features/cairn-landing.plan.md` + `docs/Cairn BI/`

---

## Context Anchor

| 키 | 내용 |
|----|------|
| **WHY** | 비로그인 방문자의 브랜드 맥락 없는 이탈 방지 → 공개 랜딩으로 신뢰 형성 후 가입/문의 전환 |
| **WHO** | 보호자(부모), 특수교사/사복사, 기관 운영자, 지자체, 미디어 |
| **RISK** | BI 색상 오용, LCP > 2.5s, WCAG AA 미달, 모바일 반응형 깨짐 |
| **SUCCESS** | CTA 클릭률 5%+, Lighthouse 90+, WCAG 2.2 AA, LCP ≤ 2.5s |
| **SCOPE** | MVP: 홈(섹션 스크롤) + /contact. 블로그·다국어 v2 |

---

## 1. 아키텍처 개요

### 1.1 선택: Option C — Next.js App Router + MDX + Server Actions

```
[브라우저]
    │  HTTP GET /
    ▼
[Next.js App Router]
    │  app/(public)/layout.tsx  ← 퍼블릭 레이아웃 (헤더/푸터 포함, 미들웨어 제외)
    │  app/(public)/page.tsx    ← 홈 랜딩 (정적 렌더링, SSG)
    │  app/(public)/contact/page.tsx ← 문의 폼
    │
    ├── components/landing/     ← 랜딩 전용 컴포넌트
    ├── constants/landing.ts    ← 모든 카피/데이터 분리
    └── lib/actions/contact.ts  ← Server Action (이메일 발송)
```

### 1.2 라우트 그룹 전략

```
app/
├── (public)/              ← 미들웨어 인증 제외 라우트 그룹
│   ├── layout.tsx         ← PublicLayout (GlobalHeader + Footer)
│   ├── page.tsx           ← 홈 랜딩 (/)
│   ├── contact/
│   │   └── page.tsx       ← 문의 폼 (/contact)
│   └── about/
│       └── page.tsx       ← 브랜드 소개 (/about) — P1
│
├── (app)/                 ← 기존 앱 라우트 (인증 필요)
│   └── dashboard/...
│
└── middleware.ts           ← (app)/ 만 인증 체크
```

### 1.3 렌더링 전략

| 라우트 | 방식 | 이유 |
|--------|------|------|
| `/` (홈) | SSG (정적 생성) | 콘텐츠 변경 거의 없음, 최고 성능 |
| `/contact` | SSG + Server Action | 폼만 서버 액션, 페이지는 정적 |
| `/about` | SSG | 정적 콘텐츠 |

---

## 2. 파일 구조

```
cairn-platform/
├── app/
│   ├── (public)/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── contact/
│   │       └── page.tsx
│   └── (app)/
│       └── ...
│
├── components/
│   └── landing/
│       ├── GlobalHeader.tsx       ← 퍼블릭 헤더 (로고 + 네비 + CTA)
│       ├── GlobalFooter.tsx       ← 푸터
│       ├── HeroSection.tsx        ← S-01
│       ├── BrandStorySection.tsx  ← S-02 Cairn 소개
│       ├── FourStonesSection.tsx  ← S-03 4 Stones
│       ├── AudienceTabSection.tsx ← S-04 대상별 탭
│       ├── FeaturesSection.tsx    ← S-05 핵심 기능
│       ├── PricingSection.tsx     ← S-06 요금제
│       ├── PartnersSection.tsx    ← S-07 파트너십
│       ├── ManifestoSection.tsx   ← S-08 매니페스토
│       ├── ContactForm.tsx        ← /contact 폼
│       └── ui/
│           ├── StoneCard.tsx      ← 4 Stones 개별 카드
│           ├── FeatureCard.tsx    ← 기능 소개 카드
│           └── PricingCard.tsx    ← 요금 플랜 카드
│
├── constants/
│   └── landing.ts                 ← 모든 카피 · 데이터 중앙 관리
│
├── lib/
│   └── actions/
│       └── contact.ts             ← Server Action (문의 폼 처리)
│
├── public/
│   └── images/
│       └── landing/
│           ├── hero-bg.jpg        ← Hero 배경 (손·발걸음, 새벽 광원)
│           └── favicon/           ← 파비콘 세트
│
└── styles/
    └── tokens.css                 ← BI 디자인 토큰 (CSS 변수)
```

---

## 3. BI 디자인 토큰 (CSS 변수)

```css
/* styles/tokens.css */
:root {
  /* Color — Trail at Dawn */
  --color-stone-gray: #5B6660;
  --color-moss-green: #7A8B6E;
  --color-lantern-amber: #C4923D;
  --color-misty-cream: #F5F2EB;
  --color-slate-charcoal: #2C3330;
  --color-trail-red: #A24A3D;

  /* Extended Palette */
  --color-stone-10: #EEF0EE;
  --color-stone-30: #C8CDC9;
  --color-stone-70: #3F4744;
  --color-stone-90: #1F2422;
  --color-amber-10: #FBF1DD;
  --color-amber-30: #E5C485;

  /* Typography */
  --font-headline: 'Pretendard', 'Inter', sans-serif;
  --font-body: 'Pretendard', 'Inter', sans-serif;
  --font-serif: 'KoPub 바탕체', serif;     /* 매니페스토 인용 */

  /* Font Weights — Medium 500 ONLY, Bold 700 금지 */
  --fw-regular: 400;
  --fw-medium: 500;

  /* Type Scale (8px 기반) */
  --text-display: 48px;   /* Hero 헤드라인 */
  --text-h1: 32px;
  --text-h2: 24px;
  --text-h3: 20px;
  --text-body-l: 17px;
  --text-body: 15px;
  --text-caption: 13px;

  /* Spacing (8px grid) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 16px;
  --space-4: 24px;
  --space-5: 32px;
  --space-6: 48px;
  --space-7: 64px;
  --space-8: 96px;

  /* Motion */
  --duration-micro: 120ms;
  --duration-standard: 240ms;
  --duration-emphasis: 360ms;
  --ease-out: ease-out;
  --ease-in-out: ease-in-out;
  --ease-emphasis: cubic-bezier(0.2, 0.8, 0.2, 1);
}
```

**Tailwind 확장 설정 (`tailwind.config.ts`)**

```typescript
theme: {
  extend: {
    colors: {
      'stone-gray': '#5B6660',
      'moss-green': '#7A8B6E',
      'lantern-amber': '#C4923D',
      'misty-cream': '#F5F2EB',
      'slate-charcoal': '#2C3330',
      'trail-red': '#A24A3D',
    },
    fontFamily: {
      sans: ['Pretendard', 'Inter', 'sans-serif'],
      serif: ['KoPub 바탕체', 'serif'],
    },
    fontWeight: {
      // 400, 500만 허용 — 700(Bold) 의도적 미정의
      regular: '400',
      medium: '500',
    },
  }
}
```

---

## 4. 섹션별 컴포넌트 설계

### 4.1 GlobalHeader

```tsx
// components/landing/GlobalHeader.tsx

interface GlobalHeaderProps {
  transparent?: boolean  // Hero 위에서는 투명 배경
}

// 구조
<header className="sticky top-0 z-50 ...">
  <div className="container mx-auto flex items-center justify-between">
    <Logo />                    {/* Wordmark "cairn" */}
    <nav>                       {/* 소개 · 기능 · 요금 · 파트너십 */}
      <NavLinks />
    </nav>
    <div className="flex gap-3">
      <LoginLink />             {/* 텍스트 링크 */}
      <CTAButton>시작하기 →</CTAButton>  {/* Lantern Amber */}
    </div>
    <MobileMenuButton />        {/* 모바일 햄버거 */}
  </div>
  <MobileMenu />                {/* 풀스크린 오버레이 */}
</header>

// 스크롤 동작: scrollY > 0 → 배경 misty-cream + 하단 1px border
```

### 4.2 HeroSection (S-01)

```tsx
// components/landing/HeroSection.tsx

// 레이아웃: 2컬럼 (텍스트 좌 + 이미지 우) / 모바일: 단컬럼
<section className="min-h-screen flex items-center bg-misty-cream">
  <div className="container grid lg:grid-cols-2 gap-16">
    {/* 텍스트 블록 */}
    <div>
      <h1 className="text-[48px] font-medium text-slate-charcoal leading-[56px] tracking-[-0.02em]">
        한 사람이 남긴 돌이,{"\n"}
        다음 사람의 길이 됩니다.
      </h1>
      <p className="mt-6 text-[17px] font-regular text-stone-gray leading-[28px]">
        지적장애 가족의 생애주기를 함께 걷는 디지털 길잡이.
      </p>
      <div className="mt-10 flex gap-4">
        <PrimaryButton href="/signup">시작하기 — 무료로 첫 돌 쌓기</PrimaryButton>
        <SecondaryButton href="#features">서비스 소개 보기</SecondaryButton>
      </div>
      <p className="mt-8 text-[13px] text-stone-gray">
        현재 <strong>1,204가족</strong>이 함께 걷고 있습니다.
      </p>
    </div>

    {/* 이미지: 손·발걸음, 새벽 광원 */}
    <div className="relative">
      <Image
        src="/images/landing/hero-bg.jpg"
        alt="새벽 산길을 함께 걷는 손과 발걸음"
        fill className="object-cover rounded-2xl"
        priority  {/* LCP 최적화 */}
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
    </div>
  </div>
</section>
```

### 4.3 BrandStorySection (S-02)

```tsx
// 중앙 정렬, 여백 넉넉히 (60% 화면 비움 원칙)
<section className="py-24 bg-misty-cream">
  <div className="container max-w-2xl mx-auto text-center">
    {/* 어원 뱃지 */}
    <span className="text-[13px] tracking-[0.02em] text-stone-gray uppercase">
      Cairn [keərn] · 케언
    </span>

    <p className="mt-6 text-[17px] text-slate-charcoal leading-[28px]">
      스코틀랜드 게일어 càrn에서 유래.{"\n"}
      등산로에서 앞서간 사람이 다음 사람을 위해 쌓아둔 돌무더기.
    </p>

    {/* 구분선 */}
    <div className="my-10 h-px bg-stone-30 w-16 mx-auto" />

    <p className="text-[20px] font-medium text-slate-charcoal leading-[28px]">
      한 가족의 기록이,{"\n"}다음 가족의 이정표가 됩니다.
    </p>

    {/* 일러스트: 돌무더기 선화 + Lantern Amber 강조 */}
    <StonesIllustration className="mt-12 mx-auto w-40 h-40" />
  </div>
</section>
```

### 4.4 FourStonesSection (S-03)

```tsx
interface Stone {
  id: 'trust' | 'continuity' | 'community' | 'agency'
  valueKo: string   // 신뢰 | 연속성 | 연대 | 자기결정
  valueEn: string   // TRUST | CONTINUITY | COMMUNITY | AGENCY
  description: string
}

// 4개 카드 그리드 (desktop 2×2 or 4컬럼)
<section className="py-24 bg-stone-10">
  <div className="container">
    <SectionTitle>Cairn을 지탱하는 네 개의 돌</SectionTitle>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
      {FOUR_STONES.map(stone => (
        <StoneCard key={stone.id} stone={stone} />
      ))}
    </div>
  </div>
</section>

// StoneCard: 상단 삼각형 아이콘 + TRUST 대문자 + 한글 + 설명
// 배경: misty-cream, 테두리: 1px stone-30
// hover: 테두리 lantern-amber (240ms ease-in-out)
```

### 4.5 AudienceTabSection (S-04)

```tsx
type AudienceKey = 'guardian' | 'person' | 'professional' | 'support-worker'

// 탭 전환은 클라이언트 컴포넌트 (상태 필요)
'use client'

// 탭 버튼 + 콘텐츠 패널
<section className="py-24 bg-misty-cream">
  <TabList>
    <Tab key="guardian">보호자</Tab>
    <Tab key="person">당사자</Tab>
    <Tab key="professional">전문가</Tab>
    <Tab key="support-worker">활동지원사</Tab>
  </TabList>

  <TabPanel key={activeTab}>
    <div className="grid lg:grid-cols-2 gap-12 mt-10">
      <div>
        {/* 페르소나별 카피 (BI §7) */}
        <blockquote className="text-[24px] font-medium italic">
          {AUDIENCE_COPY[activeTab].headline}
        </blockquote>
        <p className="mt-4 text-body text-stone-gray">
          {AUDIENCE_COPY[activeTab].description}
        </p>
        <CTAButton className="mt-8">
          {AUDIENCE_COPY[activeTab].cta}
        </CTAButton>
      </div>
      {/* 실제 사용자 인터뷰 카드 */}
      <TestimonialCard data={AUDIENCE_COPY[activeTab].testimonial} />
    </div>
  </TabPanel>
</section>
```

### 4.6 FeaturesSection (S-05)

```tsx
// 4개 기능 카드 그리드 (2×2)
// 각 카드: 아이콘(24px outlined) + 제목 + 설명
// 아이콘: Lantern Amber 활성 상태만

<section id="features" className="py-24 bg-stone-10">
  <div className="container">
    <SectionTitle>한 곳에서, 생애 전체를</SectionTitle>
    <div className="grid sm:grid-cols-2 gap-6 mt-12">
      {FEATURES.map(f => <FeatureCard key={f.id} feature={f} />)}
    </div>
  </div>
</section>
```

### 4.7 PricingSection (S-06)

```tsx
// 3열 플랜 카드
// 중간(개인 유료)을 시각적으로 강조 (lantern-amber border)

<section id="pricing" className="py-24 bg-misty-cream">
  <div className="container">
    <SectionTitle>당신의 여정에 맞게</SectionTitle>
    <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
      <PricingCard plan="free" />
      <PricingCard plan="personal" featured />    {/* lantern-amber 강조 */}
      <PricingCard plan="institution" />
    </div>
    {/* 복지관 단체 라이선스 안내 */}
    <p className="mt-6 text-center text-caption text-stone-gray">
      복지관·특수학교 단체 이용은 기관 플랜을 확인하세요.
    </p>
  </div>
</section>
```

### 4.8 ManifestoSection (S-08)

```tsx
// 전폭 배경: stone-70 (어두운 Stone Gray)
// 텍스트: stone-10 (밝은 크림)
// 폰트: KoPub 바탕체 (serif) — 브랜드 매니페스토 유일 적용

<section className="py-24 bg-stone-70">
  <div className="container max-w-xl mx-auto text-center">
    <blockquote className="font-serif text-[17px] leading-[36px] text-stone-10">
      우리는 믿습니다.{"\n\n"}
      어떤 가족도 같은 길을 처음부터 다시 헤매서는 안 된다는 것을.{"\n"}
      ...
    </blockquote>
    <p className="mt-10 text-caption text-stone-30">— Cairn</p>
  </div>
</section>
```

---

## 5. constants/landing.ts (카피 데이터 분리)

```typescript
// constants/landing.ts
// 모든 섹션 카피·데이터를 한 파일에서 관리 → 코드 수정 없이 카피 변경 가능

export const FOUR_STONES = [
  {
    id: 'trust',
    valueEn: 'TRUST',
    valueKo: '신뢰',
    description: '의료·민감 정보를 다루는 만큼 보안과 윤리를 최우선으로 합니다.',
    icon: 'ShieldIcon',
  },
  {
    id: 'continuity',
    valueEn: 'CONTINUITY',
    valueKo: '연속성',
    description: '파편화된 기록을 생애주기 6단계에 걸쳐 중단 없이 잇습니다.',
    icon: 'PathIcon',
  },
  {
    id: 'community',
    valueEn: 'COMMUNITY',
    valueKo: '연대',
    description: '한 가족의 경험은 공동체의 자산입니다. 우리는 서로의 이정표가 됩니다.',
    icon: 'StonesIcon',
  },
  {
    id: 'agency',
    valueEn: 'AGENCY',
    valueKo: '자기결정',
    description: '당사자가 자신의 삶과 길을 스스로 선택할 수 있도록 데이터로 조력합니다.',
    icon: 'CompassIcon',
  },
] as const

export const AUDIENCE_COPY = {
  guardian: {
    headline: '"매번 처음부터 설명하지 않아도 되는 곳."',
    description: '한 번 기록하면 다음 기관에도 이어집니다. 복약, 병력, IEP, 복지 급여를 한 곳에서.',
    cta: '보호자로 시작하기',
    testimonial: { name: '김미영', age: 52, quote: '22년 돌봄의 기록이 이제 한 앱에 있어요.' },
  },
  person: {
    headline: '"내 길은 내가 표시합니다."',
    description: '이모지와 내 사진으로 오늘 기분을 기록하고, 내가 좋아하는 프로그램을 찾아보세요.',
    cta: '당사자로 시작하기',
    testimonial: { name: '이민준', age: 22, quote: '저도 제 이야기를 할 수 있어요.' },
  },
  professional: {
    headline: '"한 명의 이용자, 한 화면에서."',
    description: '동의 기반 통합 뷰로 케이스를 빠르게 파악하고, IEP를 함께 작성하세요.',
    cta: '전문가로 시작하기',
    testimonial: { name: '이수진', age: 34, quote: '12명 케이스를 하나의 앱으로 관리해요.' },
  },
  'support-worker': {
    headline: '"30초 안에 기록하고, 바로 현장으로."',
    description: '음성 메모로 행동로그를 빠르게 남기고, QR로 응급 정보를 즉시 확인하세요.',
    cta: '활동지원사로 시작하기',
    testimonial: { name: '장현수', age: 28, quote: '현장에서 한 손으로도 기록할 수 있어요.' },
  },
}

export const FEATURES = [
  {
    id: 'lifelog',
    icon: 'TimelineIcon',
    title: '생애주기 연속 기록',
    description: '영유아기부터 성인기까지, 사진·음성·영상으로 단 하나의 타임라인.',
  },
  {
    id: 'matching',
    icon: 'MapIcon',
    title: 'AI 맞춤 복지 매칭',
    description: '당사자 프로파일에 맞는 복지 급여와 프로그램을 추천합니다.',
  },
  {
    id: 'community',
    icon: 'StonesGroupIcon',
    title: '자조모임 커뮤니티',
    description: '먼저 걸은 가족과 연결되고, 경험을 나눕니다.',
  },
  {
    id: 'qr',
    icon: 'QrIcon',
    title: 'QR 응급카드',
    description: '계정 없이 3초 안에 응급 정보를 확인할 수 있습니다.',
  },
]

export const PRICING = {
  free: {
    name: '무료',
    price: '0원',
    features: ['복약·기분 기록 무제한', '기본 복지 추천 5건', '커뮤니티 읽기'],
    cta: '무료로 시작하기',
  },
  personal: {
    name: '개인',
    price: '₩9,900/월',
    featured: true,
    features: ['모든 기록 무제한', 'AI 완전 개인화', '커뮤니티 모임 개설', 'PDF 무제한'],
    cta: '14일 무료 체험',
  },
  institution: {
    name: '기관',
    price: '₩50,000/월~',
    features: ['전문가 계정 포함', '기관 관리 포털', '당사자 단체 이용', '위수탁 계약'],
    cta: '도입 문의하기',
  },
}
```

---

## 6. Server Action — 문의 폼 처리

```typescript
// lib/actions/contact.ts
'use server'

import { z } from 'zod'
import { Resend } from 'resend'

const ContactSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  organization: z.string().optional(),
  type: z.enum(['partnership', 'pilot', 'general']),
  message: z.string().min(10).max(1000),
})

export async function submitContact(formData: FormData) {
  const parsed = ContactSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten() }
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  await resend.emails.send({
    from: 'Cairn 문의 <contact@cairn.kr>',
    to: 'team@cairn.kr',
    subject: `[${parsed.data.type}] ${parsed.data.name} - ${parsed.data.organization ?? '개인'}`,
    text: parsed.data.message,
  })

  return { success: true }
}
```

---

## 7. SEO & 메타데이터

```typescript
// app/(public)/layout.tsx
export const metadata: Metadata = {
  title: {
    default: 'Cairn · 다음 사람을 위한 길잡이',
    template: '%s | Cairn',
  },
  description: '지적장애 가족의 생애주기를 함께 걷는 디지털 길잡이. 통합 기록, AI 복지 매칭, 커뮤니티, QR 응급카드.',
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://cairn.kr',
    siteName: 'Cairn',
    // OG 이미지는 정적 파일 대신 Next.js App Router 파일 컨벤션을 사용합니다.
    // app/(public)/opengraph-image.tsx → 빌드 시 /opengraph-image.png 자동 생성 (edge runtime, ImageResponse)
    // metadata.openGraph.images 에는 자동 주입되므로 명시 불필요.
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Cairn — 다음 사람을 위한 길잡이' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  icons: {
    icon: '/favicon.ico',
    apple: '/images/landing/favicon/apple-touch-icon.png',
  },
}
```

> **구현 노트 (Act-1 2026-05-09)**: `app/(public)/opengraph-image.tsx` 파일이 Next.js App Router의 [OG image 파일 컨벤션](https://nextjs.org/docs/app/api-reference/file-conventions/opengraph-image)을 따라 구현되어 있습니다. 빌드 시 `/opengraph-image-{hash}` 경로로 자동 생성되며, `layout.tsx`의 `metadata.openGraph.images`에는 `/opengraph-image.png` 로 참조합니다. `public/images/landing/og-image.png` 정적 파일은 사용하지 않습니다.

---

## 8. 접근성 설계

| 요소 | 구현 방법 |
|------|---------|
| 포커스 링 | `focus-visible:ring-2 focus-visible:ring-lantern-amber` |
| 건너뛰기 링크 | `<a href="#main">본문으로 건너뛰기</a>` (화면 밖 → 포커스 시 노출) |
| 탭 컴포넌트 | `role="tablist"` + `role="tab"` + `aria-selected` + 키보드 방향키 |
| 이미지 alt | Hero: 맥락 설명 alt / 장식용: `alt=""` |
| 모션 줄임 | `@media (prefers-reduced-motion: reduce)` → transition 제거 |
| 색상 대비 | slate-charcoal on misty-cream = 12.8:1 (AAA) |
| 폰트 확대 | `text-[17px]` → rem 단위 사용, 200% 확대 레이아웃 검증 |

---

## 9. 성능 최적화

| 항목 | 방법 |
|------|------|
| Hero 이미지 | `next/image` + `priority` (LCP 최적화) |
| 폰트 | `next/font/google` 또는 Pretendard 셀프 호스팅 + `display: swap` |
| 클라이언트 JS | AudienceTabSection만 `'use client'`, 나머지 Server Component |
| 번들 분석 | `@next/bundle-analyzer` — 200KB gzipped 이하 목표 |
| 이미지 포맷 | next/image → WebP 자동 변환 |
| 코드 스플리팅 | 섹션별 dynamic import (Intersection Observer 진입 시 로드) |

---

## 10. 테스트 계획

### 10.1 시각 회귀 테스트

```
Playwright 스크린샷 비교
├── 375px (iPhone SE)
├── 768px (iPad)
└── 1280px (Desktop)

검증 항목:
- 모든 섹션 레이아웃 깨짐 없음
- Lantern Amber 본문 사용 없음 (자동 검사)
- 여백 60% 기준 시각 확인
```

### 10.2 Lighthouse CI

```yaml
# .github/workflows/lighthouse.yml
lighthouserc:
  assert:
    preset: lighthouse:recommended
    assertions:
      categories:performance: [error, {minScore: 0.9}]
      categories:accessibility: [error, {minScore: 1.0}]
      categories:seo: [error, {minScore: 0.9}]
```

### 10.3 접근성 자동 검사

```
axe-core + jest-axe
├── 각 섹션 컴포넌트 단위 테스트
└── WCAG 2.2 AA 위반 0건 목표
```

### 10.4 E2E 핵심 플로우

```
T-01: 홈 방문 → Hero CTA 클릭 → /signup 이동
T-02: 홈 방문 → 파트너십 CTA → /contact 이동 → 폼 제출 → 성공 메시지
T-03: 대상별 탭 4개 전환 → 각 탭 콘텐츠 노출 확인
T-04: 뉴스레터 폼 이메일 입력 → 구독 완료 메시지
T-05: 키보드 탐색 — Tab → 모든 인터랙티브 요소 접근 가능
```

---

## 11. 구현 가이드

### 11.1 구현 순서

```
Day 1 — 기반 (Module M1)
├── app/(public)/ 라우트 그룹 생성
├── styles/tokens.css + tailwind.config.ts BI 토큰
├── GlobalHeader + GlobalFooter
└── constants/landing.ts 기본 데이터 구조

Day 2 — 상단 섹션 (Module M2)
├── HeroSection (S-01) + next/image 설정
├── BrandStorySection (S-02)
└── FourStonesSection (S-03) + StoneCard

Day 3 — 중단 섹션 (Module M3)
├── AudienceTabSection (S-04) — 'use client' 탭
├── FeaturesSection (S-05)
└── PricingSection (S-06)

Day 4 — 하단 + 서브페이지 (Module M4)
├── PartnersSection (S-07)
├── ManifestoSection (S-08)
├── GlobalFooter 완성 (뉴스레터 폼)
└── /contact 페이지 + ContactForm + Server Action

Day 5 — 마무리 (Module M5)
├── SEO 메타데이터 + OG 이미지 생성
├── 반응형 검증 (375/768/1280px)
├── Lighthouse CI + axe-core 검사
└── BI 체크리스트 100% 통과 확인
```

### 11.2 BI 체크리스트 (구현 중 수시 확인)

```
[ ] Lantern Amber가 CTA 버튼/활성 아이콘 외에 사용되지 않았는가?
[ ] Bold(700) 폰트 무게를 사용하지 않았는가? (Medium 500만)
[ ] 섹션 간 여백이 충분한가? (화면의 약 60%)
[ ] 그림자(shadow), 그라디언트를 사용하지 않았는가?
[ ] 이미지가 디바이스·스마트폰이 아닌 손·발걸음·자연길인가?
[ ] 카피 톤이 차분하고 단단한가? (다급하거나 감성과잉 없음)
[ ] "수혜자", "관리", "솔루션" 표현을 사용하지 않았는가?
```

### 11.3 Session Guide (모듈 맵)

```
/pdca do cairn-landing --scope M1   → 기반: 토큰·헤더·푸터
/pdca do cairn-landing --scope M2   → 상단: Hero·브랜드소개·4Stones
/pdca do cairn-landing --scope M3   → 중단: 대상탭·기능·요금
/pdca do cairn-landing --scope M4   → 하단: 파트너십·매니페스토·문의폼
/pdca do cairn-landing --scope M5   → 마무리: SEO·QA·접근성
```

---

*Design v1.0 · cairn-landing · 2026-05-08*
