# Carin 랜딩페이지

_Started 2026-05-08 11:33 UTC_

---

## User

Carin 플랫폼 Landing 페이지 디자인 해줘

## Assistant

_[tool: read_file]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: copy_starter_component]_

_[tool: update_todos]_

_[tool: write_file]_

_[tool: snip]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Cairn 랜딩 페이지를 BI 가이드라인(Trail at Dawn 팔레트, Pretendard Medium 500 only, 60% 여백, Lantern Amber CTA·강조 전용)에 맞춰 단일 풀스크롤 페이지로 완성했습니다.

**구성 (S-01 → Footer)**
- Hero · Cairn 소개 · 4 Stones · 대상별 탭(보호자/당사자/전문가/활동지원사) · 핵심 기능 4종 · 요금제 3단 · 파트너십(B2B/B2G) · 매니페스토(Noto Serif KR, Stone-90) · Footer + 뉴스레터

**Tweaks 패널**
- Hero Layout (Split / Centered)
- Lantern Amber 강조 on/off
- Stone cards Outline / Dark
- Section padding Spacious / Compact

Hero 이미지는 BI §9 규격(손·발걸음·새벽 광원)대로 실사 촬영본으로 교체할 수 있도록 모노스페이스 태그가 달린 placeholder로 두었습니다. 다음 단계로 /contact 폼 서브페이지나 /about 브랜드 스토리를 별도로 만들면 좋겠습니다.

## User

Verifier agent check completed

## Assistant

_[tool: str_replace_edit]_

_[tool: snip]_

_[tool: done]_

헤더 네비 줄바꿈 이슈를 수정했습니다. (980px·820px 브레이크포인트 추가, `white-space: nowrap`)

## User

화면 구성이 Wide 모니터에 맞춰 주고 글자크기로 조금 더 크게해서 가독성이 좋으면 좋겠어

## Assistant

_[tool: str_replace_edit]_

_[tool: snip]_

_[tool: done]_

Wide 모니터에 맞게 컨테이너를 1480px로 넓히고, 본문 17px / Display 76px / H1 52px 등 전반적인 타입 스케일을 한 단계 키웠습니다. 섹션 패딩과 카드 여백도 같이 늘려 가독성과 호흡을 확보했습니다.

## User

기본 배경색이 새벽을 나타내면서도 가독성이 좋게수정이 필요해

## Assistant

_[tool: snip]_

_[tool: str_replace_edit]_

_[tool: done]_

새벽 여명을 표현하는 미묘한 방사형 그라디언트(우상단 amber, 좌상단 dawn blush)를 misty cream 위에 깔았습니다. 본문 텍스트 대비는 그대로 AAA를 유지하고, Stones·Footer 섹션도 새 dawn-mist 톤으로 통일했습니다.

## User

전체적으로 지나치게 파스텔톤이라 임팩트가 없어보임. 더 세련되게 디자인 해줘

## Assistant

_[tool: str_replace_edit]_

_[tool: snip]_

_[tool: done]_

전체적으로 더 단단하고 에디토리얼한 느낌으로 다시 셋팅했습니다.

- **베이스 톤**: 옅은 파스텔 크림 → 깊은 dawn cream(#EFE7D5) + dawn blush 섹션 대비
- **임팩트 슬랩**: Features 섹션 전체를 ink 다크로 전환 (lantern amber 호버 강조)
- **요금제**: 추천 플랜을 ink 블록으로 반전 — amber 라벨이 어둠 속 등불처럼
- **파트너십**: B2G 카드 다크 반전으로 B2B/B2G 시각 차별화
- **매니페스토**: ink + 중앙 amber 발광 그라디언트
- **푸터**: 풀다크 ink로 마무리 — 강한 클로징
- **CTA**: primary를 ink로 변경, amber는 등불 강조에만 사용 (BI 2% 비율 더 정확히)

## User

'cairn'플랫폼 서비스의 BI 로고를 더 세련되게 먼저 5개 정도 제작해서 보여줘

## Assistant

_[tool: snip]_

_[tool: write_file]_

_[tool: done]_

`Cairn Logo Explorations.html`에 다섯 가지 BI 로고 방향을 정리했습니다.

- **01 / Stack** — 비대칭 돌 일곱 개, 최상단만 amber. 메인 마크 후보.
- **02 / Letter** — 'cairn' 워드마크. 마지막 'n'의 우측 줄기를 들어올리고 그 위에 작은 amber 돌.
- **03 / Marker** — 두 개의 윤곽 돌 + amber 점. 파비콘·워터마크용 최절제 형태.
- **04 / Monogram** — 다섯 개의 둥근 돌이 쌓여 'c'를 만드는 모듈러 모노그램.
- **05 / Direction** — 점선 트레일을 따라 오르는 세 돌과 끝의 amber 등불 + 가로 lockup.

각 카드에 컨셉·용도·Form/Color/Voice 사양을 같이 표기했습니다. 마음에 드는 방향을 알려주시면 그 안을 단독 시스템(클리어스페이스·최소 사이즈·다크/라이트·반박 처리·앱 아이콘)으로 발전시키겠습니다.

## User

BI 디자인을 본 서비스와 잘 어울리게 상표권 등록 가치도 있을 정도의 수준높은 BI 로고를 만들어줘

## Assistant

_[tool: snip]_

_[tool: write_file]_

_[tool: done]_

_[tool: update_todos]_

_[tool: snip]_

`Cairn BI System.html`로 상표권 출원이 가능한 수준의 BI 시스템을 정리했습니다.

**The Mark — 세 개의 돌 + 하나의 등불**
- 비대칭으로 쌓인 세 돌(±4·±6 단위 오프셋)과 분리된 한 점의 amber 등불. '먼저 걸은 사람이 다음 사람에게 남기는 표식'이라는 본질을 두 개의 도형(캡슐 + 원)으로만 환원.
- 240단위 그리드 위에서 작도 — 너비 비율 1.6 : 1.3 : 0.95, 각 돌의 코너는 완전 캡슐.

**시스템 구성 — 7개 섹션**
1. § 01 Primary Light / Dark 두 출력 + 사양표
2. § 02 Construction (그리드·클리어스페이스·최소 사이즈)
3. § 03 Wordmark + 가로/세로 Lockup — 'n'의 우측 줄기를 들어올리고 그 위에 amber 점
4. § 04 색 변형 4종 (Primary · Reverse · Amber Foil · Outline)
5. § 05 Application — iOS 앱 아이콘, 다크 스플래시, 16/32/64 favicon, 박 처리 명함
6. § 06 Don'ts — 회전·왜곡·오프팔레트·그림자 금지
7. Trademark filing 권고 — Nice 09·42·44, Composite mark, KR → US/EU/JP (Madrid 우선)

마음에 드시면 이 마크를 메인 랜딩(`cairn-landing.html`) 헤더와 푸터에 실제로 적용해 드릴 수 있고, 정식 출원 전 KIPRIS·Madrid 선출원 검색 가이드도 다음 단계로 진행 가능합니다.

## User

BI 활용가이드도 작성해줘

## Assistant

_[tool: write_file]_

_[tool: snip]_

_[tool: done]_

`Cairn BI Guidelines.html` — 21페이지 브랜드 가이드북을 작성했습니다.

**구성**
- **Cover · TOC** (p.01–02)
- **§ 01 The Essence** — 브랜드 약속 + 4가지 인격(Calm·Honest·Steady·Warm) + What We Are NOT
- **§ 02 Logo System** — Clearspace(x = 마크 높이의 1/5), 최소 사이즈(16/24/48/88px), Don'ts 6종
- **§ 03 Color** — 6색 팔레트 + 60/33/5/2 사용 비율 + WCAG AAA 페어링 검증표
- **§ 04 Typography** — Pretendard·Inter·IBM Plex Mono의 위계와 한국어 조판 규칙
- **§ 05 Voice & Tone** — YES/NO 6쌍 예시 + 권장/금지 어휘 리스트
- **§ 06 Imagery** — 자연광 다큐멘터리 룰 + 1/3 격자 컴포지션 + 색보정 프리셋
- **§ 07 Applications** — 명함·웹·웰컴키트·굿즈·OOH 모자이크 + 이메일/푸시 톤
- **§ 08 Co-branding** — 파트너 로고 결합 패턴 3종(+, ×, in partnership with) + 금지 사항
- **§ 09 Legal & Trademark** — Nice 분류·색채청구·국제출원 권고·™/® 사용법
- **Asset Library + Closing** (p.20–21)

각 섹션은 좌측 컨셉 설명 + 우측 시각 사양의 에디토리얼 스프레드로 구성했습니다. 필요하시면 PDF 출력, Figma 라이브러리 키트, 또는 부록(아이콘 시스템·모션 가이드) 추가 작성도 가능합니다.

## User

Export this design as an editable PPTX: Cairn BI Guidelines.html

## Assistant

_[tool: snip]_

_[tool: show_to_user]_

_[tool: gen_pptx]_

_[tool: snip]_

_[tool: gen_pptx]_

`cairn-bi-guidelines.pptx` 다운로드를 시작했습니다. 21페이지가 모두 편집 가능한 텍스트·도형으로 변환되어 PowerPoint에서 바로 수정하실 수 있습니다.

## User

Export this design as an editable PPTX: Cairn BI System.html

## Assistant

_[tool: snip]_

_[tool: gen_pptx]_

_[tool: gen_pptx]_

_[tool: gen_pptx]_

_[tool: snip]_

_[tool: show_to_user]_

_[tool: gen_pptx]_

`cairn-bi-system.pptx` 다운로드를 시작했습니다. 9개 섹션이 편집 가능한 PowerPoint 슬라이드로 변환되었습니다.

## User

Export this design as an editable PPTX: Cairn BI System.html

## Assistant

_[tool: snip]_

_[tool: gen_pptx]_

