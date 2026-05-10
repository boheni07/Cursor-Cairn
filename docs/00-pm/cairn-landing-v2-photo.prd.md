# Cairn Landing v2 — Visual Asset (Hero Photo + Feature Demo) PRD

| 항목 | 내용 |
|------|------|
| **Feature ID** | `cairn-landing-v2-photo` |
| **작성일** | 2026-05-09 (W19) |
| **상태** | Draft — Plan Phase 진입 대기 |
| **부모 PRD** | [cairn.prd.md](./cairn.prd.md) (제품 v2.0) |
| **부모 Feature** | [cairn-landing.plan.md](../01-plan/features/cairn-landing.plan.md) · [cairn-landing.report.md](../04-report/cairn-landing.report.md) (Match Rate 97%, 2026-05-09 완료) |
| **Source-of-Truth (사진 사양)** | [hero-photo-brief.md](../Cairn%20BI/hero-photo-brief.md) |
| **유관 입력 (이해관계자)** | [cairn-landing.stakeholder-feedback.md](../03-analysis/cairn-landing.stakeholder-feedback.md) §5 (A-1, A-3) |
| **livinglab 의존성** | 2026-05-22 (실 인터뷰 — 후행 검증 데이터로 활용) |

---

## 1. Executive Summary

| 관점 | 내용 |
|------|------|
| **Problem** | cairn-landing v1은 NPS 9.0을 달성했으나 두 가지 시각 자산이 비어 있다 — Hero placeholder SVG (LQ-01)와 Features 섹션의 데모 이미지 부재 (A-3). 이로 인해 (a) Hero 신뢰감 +α 미회수, (b) B2B/B2G 의사결정 라인이 캡처 한 장만으로 단축될 수 있는 기회 손실. |
| **Solution** | 부모 PRD의 시장·페르소나·BI를 그대로 상속한 **시각 자산 획득 전용 마이크로 사이클**. Hero 1컷(촬영 또는 라이선스) + Features 4컷(목/실 화면) 확보 후 next/image로 통합. |
| **Function / UX Effect** | LCP placeholder → 실 사진 교체로 정서·신뢰감 회수, FeaturesSection에 첫 번째 가시 증거 도입 — 이수진 페르소나의 인용 "IEP 공동 작성 화면 한 장만 있으면 결재 라인 절반 단축"의 직접 해소. |
| **Core Value** | 자산 1회 확보로 B2C 정서(Hero) + B2B/B2G 의사결정 속도(Features) 두 축의 컨버전을 동시에 끌어올리는 **저비용 고레버리지** 사이클. |

---

## 2. Inherited Context (No Re-derivation)

본 PRD는 부모 [cairn.prd.md](./cairn.prd.md)의 Beachhead(특수학교·복지관 B2B + 보호자 B2C), GTM(B2C 무료→유료, B2B SaaS, B2G 보조금), TAM/SAM/SOM, 6 페르소나(김미영·이민준·이수진·장현수·정OO·박OO 등)를 그대로 **상속**한다. 본 PRD는 **재산출하지 않으며**, 시각 자산 의사결정에 한정한다. 사진 컴포지션·기술 사양·후보정 가이드의 단일 출처는 [hero-photo-brief.md](../Cairn%20BI/hero-photo-brief.md)이며, 본 문서는 해당 브리프를 **참조**할 뿐 복제하지 않는다.

---

## 3. Scope

### 3.1 In Scope

- Hero 사진 1컷 (스톡 라이선스 또는 프리랜스/자체 촬영) 후보 선정·라이선스·후보정·`/public/hero/` 적재·`HeroSection.tsx` 통합
- Features 데모 이미지 4컷 (FEATURES = `lifelog` / `matching` / `community` / `qr`) — 목업 또는 실 제품 캡처
- next/image 최적화 (WebP·@1x/@2x srcset·lazy loading 정책·LCP 우선 prefetch)
- 접근성 메타데이터 (alt 텍스트, decorative role 결정, aria-label 갱신)
- BI §9·§11 컴플라이언스 자가 검증 (그림자·그라디언트·HDR 금지)
- 모델 릴리스·라이선스 증빙 보관 워크플로 (간이 — `docs/Cairn BI/licenses/` 폴더 도입)

### 3.2 Out of Scope

- Hero/Features 외 섹션의 사진 교체 (Brand Story, Audience, Partners, Manifesto 등은 v1 그대로 유지)
- 새로운 카피·레이아웃·색·폰트 변경 (v2 시각 자산만)
- 새로운 시장/페르소나/GTM 분석 — 부모 PRD 상속
- livinglab 인터뷰 (2026-05-22, 별도 사이클 `cairn-landing-livinglab` 권장)
- 영상 콘텐츠 (Phase 5+ 별도 검토)

---

## 4. JTBD — Visitor-Focused (Concise)

> **방문자가** 이 페이지에 처음 도착했을 때 (When), **3초 안에 "이 서비스가 누구의·무엇을 위한 것인지" 직관적으로 파악하고 (Job)**, **다음 행동(스크롤·CTA·기관 도입 문의) 결정에 필요한 시각적 증거를 갖고자 한다 (Outcome).** Hero는 정서적 신호(보편적 "여정")를 주고, Features는 "실제로 작동하는 모습"의 증거를 준다.

- **Hero JTBD**: 따뜻하고 신뢰감 있는 첫인상으로 "여기 머물 가치가 있다" 결정 (B2C 보호자·당사자·활동지원사)
- **Features JTBD**: "이 도구가 실제로 우리 업무 흐름을 바꿀 수 있는가" 빠른 판단 (B2B 이수진·정OO 라인)

---

## 5. Decision Points (Plan 단계에서 사용자 확정 필요)

### DP-1 · Hero 사진 획득 방식

| 옵션 | 비용 | 시간 | 품질 | 권장 |
|------|------|------|------|:---:|
| A. 스톡 라이선스 (1차, Adobe Stock / Unsplash+) | ₩5~30만 | 즉시 | 중상 | ✅ 1차 |
| B. 프리랜스 사진작가 (반일) | ₩30~80만 | 1~2주 | 고 | — |
| C. 자체 촬영 (스마트폰·자연광) | ₩0 | 반나절 | 중 | △ 백업 |
| D. 스튜디오+모델 | ₩200~500만 | 1주+ | 최고 | ✗ 과투자 |

**권장**: 브리프 §10에 따라 **1차 A → 베타 검증 후 2차 B 또는 C** (2026-06+).

### DP-2 · 컴포지션 선택 (브리프 §3 참조)

| 옵션 | 메타포 강도 | 모바일 가독성 | 제작 난이도 | CTO Lead 1차 추천 |
|------|:---:|:---:|:---:|:---:|
| A. 돌무더기와 손 | 최고 | 우수 | 낮음 (스톡 풍부) | ✅ 1순위 |
| B. 두 발걸음, 흙길 | 중 | 양호 | 낮음 | 보류 (4 Stones 섹션과 중복) |
| C. 새벽 안개 길 | 매니페스토 톤 | 약 (모바일 메시지 약함) | 중 | 2순위 |

**권장**: **Option A** (스톡 검색어 풍부 + 브랜드 본 메타포 + 모바일 강함).

### DP-3 · Features 데모 이미지 — 목 vs 실

| 옵션 | 장점 | 단점 |
|------|------|------|
| A. 디자인 목업 (Figma export, 한국어 UI) | 제품 미완성 단계에서도 즉시 제작·BI 100% 준수 | "실 제품 같지 않다"는 신호 우려 |
| B. 실 제품 화면 캡처 (현재 구현된 부분만) | 신뢰감 최고 | 4개 기능 중 일부만 가능 (lifelog/matching/community/qr 모두 미구현 가능성 높음) |
| C. 하이브리드 (실 화면 1~2 + 목업 2~3, 캡션에 "예시 화면" 명시) | 정직성 + 풍부함 | 제작 비용 분산 |

**권장**: 현 시점 제품 구현 상태를 점검 후, **C — 하이브리드** 또는 (구현물 부재 시) **A — 목업 4컷, 캡션에 "예시 UI" 명시**. 실제 결정은 Plan 단계에서 구현 상태 확인 후 확정.

**4 컷 매핑** (constants/landing.ts FEATURES 순서 그대로):
1. `lifelog` — 타임라인 + 멀티미디어 카드 1장
2. `matching` — 복지 매칭 추천 카드 + 신청 기한 알림
3. `community` — 자조모임 스레드 카드
4. `qr` — QR 응급카드 미리보기 (모바일 프레임)

### DP-4 · 라이선스 플랫폼

| 옵션 | 비용 | 모델 릴리스 | 한국적 정서 검색력 | 권장 |
|------|------|:---:|:---:|:---:|
| Unsplash / Pexels (무료) | ₩0 | 변동 (작가별) | 약~중 | △ 1차 후보 |
| Unsplash+ (구독) | $12~/월 | 명확 | 중 | ✅ 권장 |
| Adobe Stock (유료) | ₩5~30만/장 | 명확 | 강 (Korea 라이브러리) | ✅ 권장 |
| iStock / Getty | ₩10~50만/장 | 명확 | 중상 | — 예산 초과 시 보류 |

**권장**: **Unsplash+ 우선 검색 → 적합 자산 부재 시 Adobe Stock 1장 결제**. 모든 자산은 모델 릴리스 PDF/링크를 `docs/Cairn BI/licenses/{asset-id}.md`에 보관.

### DP-5 · 모델 릴리스 & 식별 정책

| 옵션 | 적용 |
|------|------|
| A. 얼굴 비식별 (손·발·실루엣만) | ✅ 권장 — BI §9 1번 규칙 |
| B. 얼굴 식별 + 모델 릴리스 + 본인 동의서 | 후속 (자체 촬영 시 베타 가족 동의 필수) |
| C. 식별 가능 얼굴 + 사전 동의 없음 | ✗ 절대 금지 |

**권장**: 1차에서는 **A 일관 적용**. 2차 자체 촬영(2026-06+)에서 베타 가족 동의 시에만 B 검토.

---

## 6. Success Criteria

| ID | 기준 | 측정 방법 |
|----|------|----------|
| **SC-V2-01** | Hero LCP ≤ 2.5s (모바일 mid-tier 기준) — 부모 SC-03 계승 | Lighthouse + WebPageTest |
| **SC-V2-02** | Features 4컷 통합 후 페이지 총 JS+이미지 가중치가 v1 대비 +15% 이내 | `next build` 산출 + Lighthouse Total Byte Weight |
| **SC-V2-03** | BI §9·§11 100% 준수 (그림자·그라디언트·HDR 후보정 없음) | 자가 체크리스트 (`bi-check.mjs` 확장) + 디자인 리드 1인 리뷰 |
| **SC-V2-04** | WCAG 2.2 AA — Hero alt 텍스트는 서술형(decorative 아님), Features alt는 기능 의미 전달 | 접근성 검수 + 최OO 페르소나 검증 가이드 |
| **SC-V2-05** | 5개 자산 모두 상업용 라이선스 + 모델 릴리스 PDF 보관 | `docs/Cairn BI/licenses/` 디렉터리 5개 항목 존재 |

---

## 7. Risks

| ID | 리스크 | 영향 | 완화책 |
|----|------|:---:|------|
| R1 | 스톡 사진 — BI §9 그라디언트·HDR 위반 잠재 | 중 | 후보군 5장 사전 BI 체크, 후보정으로 제거 가능한 항목만 통과 |
| R2 | 모델 릴리스 누락 — 추후 법적 리스크 | 고 | DP-5 옵션 A 일관 적용 + 라이선스 증빙 의무화 |
| R3 | 장애 표현 윤리 — poverty porn / 휠체어 부각 / 의료기기 노출 | 고 | BI 금지 키워드 체크리스트 + 이수진·최OO 페르소나 사전 리뷰 |
| R4 | LCP 200KB 초과 — Hero 사진 용량 폭증 | 중 | WebP 변환 후 Lighthouse 검증, 200KB 초과 시 재인코딩 |
| R5 | Features 목업이 "실 제품 미존재" 신호로 읽힘 (B2B 신뢰감 역전) | 중 | 캡션 "예시 화면" 명시 + 첫 캡처는 가능하면 실 화면으로 |
| R6 | 자체 촬영 일정 불확실 → 1차 자산 장기 잔류 | 저 | 2차 (2026-06+) 캘린더 마일스톤 등록, 1차 자산은 6개월 갱신 가정 |
| R7 | Adobe Stock 한국 정서 자산 부족 — 검색 실패 | 중 | DP-4 Unsplash+ → Adobe → iStock 폴백 시퀀스 사전 합의 |
| R8 | 향후 재촬영 시 Hero 교체로 SEO 메타이미지·SNS OG 일관성 깨짐 | 저 | 자산 ID 기반 메타 OG 갱신 절차를 Design 단계에서 정의 |

---

## 8. Stakeholders

| 역할 | 책임 |
|------|------|
| **Product / CTO Lead** (사용자) | DP-1~5 최종 결정, 예산 승인, BI 컴플라이언스 |
| **디자인 리드** | 후보군 5장 1차 스크리닝, BI §9·§11 검수, alt 텍스트 검수 |
| **사진작가 / 스톡 플랫폼 벤더** | (DP-1=B 선택 시) 촬영·납품, (A 선택 시) 라이선스 발급 |
| **법무 (외부)** | 모델 릴리스 양식 검토 (자체 촬영 시), 라이선스 약관 확인 |
| **CTO 통합 담당** | next/image 통합, LCP 측정, OG 메타 갱신 |
| **페르소나 리뷰어** (이수진·박OO·최OO) | DP-2 컴포지션 1순위 후보 시안 리뷰 (2026-05-15 예정) |
| **livinglab 5명** (2026-05-22) | 후행 검증 — Hero 사진 정서 반응 인터뷰 |

---

## 9. Open Questions (Plan 단계로 이월)

| ID | 질문 | 의사결정 데드라인 |
|----|------|:---:|
| **OQ-V2-01** | 사진 예산 승인 — Adobe Stock 단건 ₩5~30만 / 프리랜스 ₩30~80만 / 자체 무료 중 어느 트랙? | Plan 시작 시점 |
| **OQ-V2-02** | Features 4컷 — 현재 제품 구현 상태에서 실 화면 캡처 가능한 기능은 몇 개인가? (DP-3 결정 입력) | Plan 단계 (구현 점검 필요) |
| **OQ-V2-03** | 자체 촬영(브리프 §10 step 4) — 2026-06+ 일정 확정 가능한가? 베타 가족 풀 확보 여부 | livinglab 인터뷰(2026-05-22) 직후 |
| **OQ-V2-04** | OG/SNS 메타이미지에도 신규 Hero를 동기화할 것인가, 별도 SNS 전용 컷을 둘 것인가? | Design 단계 |

---

## 10. Next Phase Hand-off

본 PRD는 시각 자산 획득에 한정된 **스코프 부속(scoped follow-on)** 사이클이다. Plan 단계에서 다음을 확정하라:

```
/pdca plan cairn-landing-v2-photo
```

Plan 단계 우선 의제:
1. DP-1~5 사용자 확정 (특히 OQ-V2-01 예산 트랙)
2. OQ-V2-02 구현 상태 점검 → DP-3 최종 결정
3. 마일스톤 정렬: 2026-05-12 후보군 → 2026-05-15 시안 리뷰 → 2026-05-19 라이선스/적용 → 2026-05-22 livinglab 후행 검증
4. SC-V2-01~05 측정 도구·자동화 (Lighthouse CI, BI Check, 라이선스 디렉터리 검사) 정의

**참고 — 본 사이클이 끝난 뒤 권장 후속**: `/pdca pm cairn-landing-livinglab` (실 인터뷰 데이터 통합 사이클).

---

*Cairn Landing v2 Photo PRD · 2026-05-09 · Scoped Follow-on to cairn-landing (97% Match Rate)*
