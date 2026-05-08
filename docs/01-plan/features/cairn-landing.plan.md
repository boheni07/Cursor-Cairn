# cairn-landing — 공개 랜딩 사이트 Plan

**Feature ID**: cairn-landing  
**작성일**: 2026-05-08  
**상태**: Plan v1.0  
**플랫폼**: Next.js (Web) — app/(public)/ 라우트 그룹  
**참고 문서**: `docs/Cairn BI/` · `docs/00-pm/cairn.prd.md` · `docs/00-pm/platform-ia.md §1`

---

## Executive Summary

| 관점 | 내용 |
|------|------|
| **Problem** | Cairn 앱에 처음 도달하는 방문자(보호자·전문가·기관)가 브랜드 맥락 없이 바로 로그인 화면을 마주쳐, 신뢰 형성 전 이탈이 발생한다 |
| **Solution** | 로그인 없이 누구나 볼 수 있는 공개 랜딩 사이트를 Next.js 앱 내 `/` 라우트로 구성 — BI 3-Layer 메시지(감정→가치→기능) 순서로 브랜드 경험을 완성한 뒤 가입/문의 CTA로 연결 |
| **Function UX Effect** | Hero에서 감동 → 4 Stones에서 신뢰 → 대상별 탭에서 공감 → 기능/요금에서 납득 → CTA에서 전환. 스크롤 한 번으로 "이 서비스가 나를 위한 것"임을 확신 |
| **Core Value** | "다음 사람을 위한 길잡이" — 첫 방문자가 Cairn의 BI(4 Stones, Trail at Dawn 컬러, 브랜드 매니페스토)를 체감하고, 가입 or 파트너십 문의로 전환 |

---

## Context Anchor

| 키 | 내용 |
|----|------|
| **WHY** | 공개 랜딩이 없으면 신뢰 없는 첫 만남 → 이탈. 브랜드 약속을 먼저 전달해야 Freemium 전환율과 기관 파일럿 신청이 가능 |
| **WHO** | 첫 방문자: 보호자(부모), 특수교사·사복사, 기관 운영자, 지자체 담당자, 미디어 |
| **RISK** | BI 컬러/폰트 미준수, 모바일 반응형 깨짐, Lantern Amber 본문 사용, 페이지 로딩 3초 초과, 접근성(WCAG AA) 미달 |
| **SUCCESS** | 방문자 → 가입 전환율 5%+, 기관 파일럿 문의 월 3건+, 페이지 로드 LCP ≤ 2.5s, WCAG 2.2 AA 준수 |
| **SCOPE** | MVP: 단일 페이지(섹션 스크롤) + /about + /contact. 블로그·다국어·애니메이션 고도화는 v2 |

---

## 1. 배경 및 목적

### 1.1 문제 정의

현재 Cairn 플랫폼은 앱 화면만 설계되어 있고, 비로그인 방문자를 위한 **공개 랜딩 페이지**가 없다.
보호자·기관 담당자가 처음 URL에 접근했을 때:
- 브랜드 맥락 없이 로그인 폼만 노출 → 신뢰 형성 전 이탈
- Cairn이 무엇인지, 왜 써야 하는지, 얼마인지 알 수 없음
- 기관 파트너십 문의 채널 없음

### 1.2 목표

1. Cairn BI를 체감할 수 있는 브랜드 경험 제공
2. 역할별(보호자/당사자/전문가) 공감 메시지로 전환 의도 형성
3. 무료 가입 CTA, 기관 파일럿 문의, 뉴스레터 구독으로 전환

---

## 2. 사용자 및 방문 맥락

| 방문자 유형 | 진입 경로 | 핵심 질문 | 원하는 전환 |
|------------|----------|----------|------------|
| 보호자(부모) | SNS 공유·부모회 추천 | "우리 아이에게 도움이 될까?" | 무료 가입 |
| 특수교사·사복사 | 동료 추천·세미나 | "IEP 작성이 편해질까?" | 가입 or 기관 문의 |
| 기관 운영자 | 영업·직접 검색 | "기관 도입 비용과 절차는?" | 파일럿 신청 |
| 지자체 담당자 | 복지부 정책 네트워크 | "공공 데이터 연계가 되나?" | 파트너십 문의 |
| 미디어·연구자 | 검색·언론 | "브랜드와 사회적 임팩트는?" | 정보 확인 |

---

## 3. 기능 요구사항

### 3.1 페이지 구성 (MVP — 단일 페이지 + 서브페이지 2개)

| # | 섹션/페이지 | 설명 | 우선순위 |
|---|------------|------|---------|
| S-01 | **Hero** | 헤드라인 + 서브카피 + CTA 2개 + 가족 이미지 | P0 |
| S-02 | **Cairn 소개** | 어원(케언) + 핵심 은유 + 돌무더기 일러스트 | P0 |
| S-03 | **4 Stones** | Trust·Continuity·Community·Agency 4개 카드 | P0 |
| S-04 | **대상별 소개 탭** | 보호자/당사자/전문가/활동지원사 탭 전환 + 카피 + 스토리 카드 | P0 |
| S-05 | **핵심 기능 소개** | 통합기록·복지매칭·커뮤니티·QR응급카드 4개 기능 카드 | P0 |
| S-06 | **요금제** | 무료/개인/기관 3단 플랜 카드 + CTA | P0 |
| S-07 | **파트너십** | B2B(복지기관·특수학교) + B2G(지자체) 소개 + CTA | P0 |
| S-08 | **매니페스토** | BI 브랜드 매니페스토 원문 인용 | P0 |
| S-09 | **Footer** | 링크·이메일·사업자정보·뉴스레터 구독 | P0 |
| P-01 | **/about** | 브랜드 스토리·팀 소개 서브페이지 | P1 |
| P-02 | **/contact** | 파일럿 신청·파트너십 문의 폼 서브페이지 | P0 |

### 3.2 글로벌 헤더 (모든 페이지 공통)

- 로고 (Wordmark "cairn") + 네비게이션 링크 (소개·기능·요금·파트너십)
- 우측: [로그인] 텍스트 링크 + [시작하기 →] Lantern Amber 버튼
- 모바일: 햄버거 메뉴 → 풀스크린 오버레이
- 스크롤 시 헤더 배경 Misty Cream + 1px Stone Gray 하단 보더

### 3.3 전환(Conversion) 요소

| 위치 | CTA | 대상 |
|------|-----|------|
| Hero | "시작하기 — 무료로 첫 돌 쌓기" (Primary) | 보호자 |
| Hero | "서비스 소개 보기" (Secondary) | 전문가·기관 |
| 요금제 무료 플랜 | "무료로 시작하기" | 보호자 |
| 요금제 기관 플랜 | "도입 문의하기" | 기관 운영자 |
| 파트너십 | "파일럿 신청하기" | 기관·지자체 |
| Footer | 뉴스레터 구독 폼 | 전체 |

---

## 4. 비기능 요구사항

### 4.1 성능

| 지표 | 목표 | 측정 방법 |
|------|------|---------|
| LCP (Largest Contentful Paint) | ≤ 2.5s | Lighthouse |
| FID (First Input Delay) | ≤ 100ms | Core Web Vitals |
| CLS (Cumulative Layout Shift) | ≤ 0.1 | Core Web Vitals |
| 번들 크기 (JS) | ≤ 200KB (gzipped) | next build 분석 |

### 4.2 접근성

| 요건 | 기준 |
|------|------|
| 색상 대비 | WCAG 2.2 AA (Slate Charcoal on Misty Cream = 12.8:1) |
| 키보드 탐색 | 모든 링크·버튼 키보드 접근 가능, 포커스 링 2px Lantern Amber |
| 스크린 리더 | ARIA 레이블 + alt 텍스트 100% |
| 폰트 확대 | 200% 확대 시 레이아웃 깨짐 없음 |
| 모션 줄임 | prefers-reduced-motion 존중 (애니메이션 off) |

### 4.3 SEO

- `<title>` + `<meta description>` 각 페이지별 고유
- OG 이미지 1200×630px (BI §15 규격)
- 파비콘 16×16 ~ 512×512 (Path Marker 마크)
- 구조화 데이터 (Organization, WebSite)
- sitemap.xml + robots.txt

### 4.4 반응형

- Mobile-first 4컬럼 그리드 (16px 거터/마진)
- Tablet 8컬럼 (768px), Desktop 12컬럼 (1280px 최대)
- 브레이크포인트: 640px / 768px / 1024px / 1280px

---

## 5. BI 적용 제약 (필수 준수)

> 이하 항목은 BI 가이드라인 v1.0 (`docs/Cairn BI/`) 기준. 위반 시 디자인 리뷰 반려.

| 항목 | 규칙 |
|------|------|
| **컬러 비율** | Misty Cream 60% · Stone Gray/Text 30% · Moss Green 8% · Lantern Amber 2% |
| **Lantern Amber** | CTA 버튼, 활성 아이콘, H2+ 큰 텍스트만. 본문(Body/Caption) 사용 금지 |
| **폰트 무게** | Pretendard/Inter Medium 500만. Bold 700 사용 금지 |
| **이미지** | 손·발걸음 중심, 새벽 광원, 자연 길. 디바이스·스마트폰 이미지 자제 |
| **아이콘** | 24×24px, 1.5px 선, 라운드 모서리 2px, Outlined monoline |
| **모션** | Standard 240ms ease-in-out. 바운스·스프링·드롭섀도우 없음 |
| **여백** | 화면의 약 60% 비워두기 (안개 철학) |
| **카피 톤** | 차분하고 단단함. "수혜자" 표현 금지. "OO님" 개인화는 앱 진입 후만 |

---

## 6. 기술 스택

| 항목 | 선택 | 이유 |
|------|------|------|
| 프레임워크 | Next.js 15 (App Router) | 기존 Cairn 앱과 동일 레포 공유 |
| 라우트 구조 | `app/(public)/` 라우트 그룹 | 로그인 미들웨어 제외, 앱 라우트와 분리 |
| 스타일링 | Tailwind CSS v4 | BI 토큰을 CSS 변수로 관리 |
| 애니메이션 | Framer Motion (경량) | prefers-reduced-motion 지원 내장 |
| 폼 | React Hook Form + 서버 액션 | /contact 문의 폼 |
| 이미지 최적화 | next/image | WebP 자동 변환, lazy loading |
| SEO | next-seo or 내장 Metadata API | OG·Twitter 카드 |
| 분석 | Vercel Analytics + GA4 | 전환 이벤트 추적 |

---

## 7. 성공 기준 (Success Criteria)

| ID | 기준 | 측정 방법 |
|----|------|---------|
| SC-01 | Lighthouse 성능 점수 90+ | CI/CD Lighthouse 자동화 |
| SC-02 | WCAG 2.2 AA 전 항목 통과 | axe-core 자동 검사 |
| SC-03 | LCP ≤ 2.5s (모바일 3G 기준) | Core Web Vitals |
| SC-04 | 방문 → CTA 클릭률 ≥ 5% | GA4 이벤트 |
| SC-05 | BI 컬러/폰트/여백 체크리스트 100% 통과 | 디자인 리뷰 |
| SC-06 | 모든 섹션 모바일(375px) 반응형 정상 렌더링 | Playwright 스크린샷 |
| SC-07 | 뉴스레터·문의 폼 제출 정상 작동 | E2E 테스트 |

---

## 8. 위험 요소 및 대응

| 위험 | 확률 | 대응 |
|------|------|------|
| BI 색상 오용 (Lantern Amber 본문) | 높음 | CSS 토큰 변수 + Storybook BI 체크리스트 |
| Hero 이미지 미확보 | 중간 | 임시 플레이스홀더 → BI §9 규격으로 촬영 의뢰 |
| /contact 폼 스팸 | 중간 | reCAPTCHA v3 또는 honeypot 필드 |
| 모바일 성능 저하 | 중간 | next/image + 폰트 서브셋 + 코드 스플리팅 |
| 카피 톤 BI 위반 | 낮음 | BI §5 보이스&톤 체크리스트 코드리뷰 포함 |

---

## 9. 구현 순서 (권장)

```
Phase 1 — 기반 구조 (1일)
├── app/(public)/ 라우트 그룹 생성
├── BI CSS 토큰 설정 (Tailwind 커스텀 컬러/폰트)
├── 글로벌 헤더 컴포넌트
└── Footer 컴포넌트

Phase 2 — 홈 페이지 섹션 (2일)
├── S-01 Hero
├── S-02 Cairn 소개
├── S-03 4 Stones
└── S-04 대상별 소개 탭

Phase 3 — 전환 섹션 (1일)
├── S-05 핵심 기능 소개
├── S-06 요금제
├── S-07 파트너십
└── S-08 매니페스토

Phase 4 — 서브페이지 + 마무리 (1일)
├── P-02 /contact 문의 폼
├── SEO 메타데이터 + OG 이미지
├── 반응형 검증 (375px ~ 1280px)
└── Lighthouse + axe-core 검사
```

---

## 10. 미결 사항

| # | 질문 | 우선순위 | 결정 시점 |
|---|------|---------|---------|
| LQ-01 | Hero 이미지 — 실제 촬영 vs 스톡 사진 vs 일러스트 | 높음 | 디자인 착수 전 |
| LQ-02 | /contact 폼 — 이메일 발송 서비스 선택 (Resend vs Nodemailer) | 중간 | Phase 4 전 |
| LQ-03 | 도메인 — cairn.kr 직접 vs app.cairn.kr (앱) + cairn.kr (랜딩) 분리 | 높음 | 배포 전 |
| LQ-04 | 뉴스레터 — Mailchimp vs Stibee vs 직접 구현 | 낮음 | Phase 4 전 |

---

*Plan v1.0 · cairn-landing · 2026-05-08*
