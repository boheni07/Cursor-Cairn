"""
Cairn PRD v2.0 — PM팀 브레인스토밍 PPT 생성 스크립트
"""
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.util import Inches, Pt
import copy

# ── 색상 팔레트 ──────────────────────────────────────────
PRIMARY      = RGBColor(0x25, 0x63, 0xEB)   # #2563EB
PRIMARY_DARK = RGBColor(0x1D, 0x4E, 0xD8)   # #1D4ED8
SECONDARY    = RGBColor(0x10, 0xB9, 0x81)   # #10B981
ACCENT       = RGBColor(0xF5, 0x9E, 0x0B)   # #F59E0B
DARK         = RGBColor(0x1E, 0x29, 0x3B)   # #1E293B
GRAY         = RGBColor(0x64, 0x74, 0x8B)   # #64748B
LIGHT        = RGBColor(0xF1, 0xF5, 0xF9)   # #F1F5F9
WHITE        = RGBColor(0xFF, 0xFF, 0xFF)
DANGER       = RGBColor(0xEF, 0x44, 0x44)   # #EF4444
PURPLE       = RGBColor(0x7C, 0x3A, 0xED)   # #7C3AED
GREEN_DARK   = RGBColor(0x06, 0x4E, 0x3B)   # #064E3B
ORANGE_DARK  = RGBColor(0xB4, 0x53, 0x09)   # #B45309

# ── 슬라이드 크기 (16:9 와이드) ──────────────────────────
W = Inches(13.33)
H = Inches(7.5)

prs = Presentation()
prs.slide_width  = W
prs.slide_height = H

BLANK = prs.slide_layouts[6]   # 완전 빈 레이아웃

# ── 헬퍼 함수 ────────────────────────────────────────────
def add_shape(slide, left, top, width, height, fill_color=None, line_color=None, line_width=None, radius=None):
    from pptx.util import Emu
    from pptx.enum.shapes import MSO_SHAPE_TYPE
    shape = slide.shapes.add_shape(
        1,  # MSO_SHAPE_TYPE.RECTANGLE
        left, top, width, height
    )
    shape.line.fill.background()
    if fill_color:
        shape.fill.solid()
        shape.fill.fore_color.rgb = fill_color
    else:
        shape.fill.background()
    if line_color and line_width:
        shape.line.color.rgb = line_color
        shape.line.width = line_width
    else:
        shape.line.fill.background()
    return shape

def add_textbox(slide, left, top, width, height, text, font_size=18, bold=False,
                color=WHITE, align=PP_ALIGN.LEFT, wrap=True, font_name="맑은 고딕"):
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = wrap
    p = tf.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    run.text = text
    run.font.size = Pt(font_size)
    run.font.bold = bold
    run.font.color.rgb = color
    run.font.name = font_name
    return txBox

def add_text_shape(shape, text, font_size=14, bold=False, color=WHITE,
                   align=PP_ALIGN.LEFT, font_name="맑은 고딕"):
    tf = shape.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    run.text = text
    run.font.size = Pt(font_size)
    run.font.bold = bold
    run.font.color.rgb = color
    run.font.name = font_name
    return shape

def multiline_textbox(slide, left, top, width, height, lines, font_size=13,
                      color=WHITE, font_name="맑은 고딕", bold_first=False,
                      line_space=None, align=PP_ALIGN.LEFT):
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    first = True
    for line in lines:
        if first:
            p = tf.paragraphs[0]
            first = False
        else:
            p = tf.add_paragraph()
        p.alignment = align
        if line_space:
            from pptx.util import Pt as UPt
            p.space_after = UPt(line_space)
        run = p.add_run()
        run.text = line
        run.font.size = Pt(font_size)
        run.font.color.rgb = color
        run.font.name = font_name
        if bold_first and first:
            run.font.bold = True
    return txBox

def inch(x): return Inches(x)
def pt_size(x): return Pt(x)

def new_slide():
    return prs.slides.add_slide(BLANK)

def bg(slide, color):
    bg_shape = slide.shapes.add_shape(1, 0, 0, W, H)
    bg_shape.fill.solid()
    bg_shape.fill.fore_color.rgb = color
    bg_shape.line.fill.background()
    return bg_shape

def gradient_bg(slide, c1, c2):
    # python-pptx doesn't support true gradients directly, use solid approximation
    bg(slide, c1)

def tag(slide, text, color=PRIMARY, left=inch(0.7), top=inch(0.55)):
    add_textbox(slide, left, top, inch(4), inch(0.35), text,
                font_size=11, bold=True, color=color, font_name="맑은 고딕")

def title_text(slide, text, left=inch(0.7), top=inch(0.9), width=inch(11.9),
               font_size=32, color=DARK, bold=True):
    add_textbox(slide, left, top, width, inch(1.2), text,
                font_size=font_size, bold=bold, color=color, font_name="맑은 고딕")

def subtitle_text(slide, text, left=inch(0.7), top=inch(1.75), width=inch(11.9),
                  font_size=16, color=GRAY):
    add_textbox(slide, left, top, width, inch(0.5), text,
                font_size=font_size, color=color, font_name="맑은 고딕")

def slide_num(slide, n, total=38):
    add_textbox(slide, inch(12.3), inch(7.1), inch(1), inch(0.35),
                f"{n} / {total}", font_size=10, color=GRAY,
                align=PP_ALIGN.RIGHT, font_name="맑은 고딕")

def card(slide, left, top, w, h, fill=LIGHT, text_lines=None, title=None,
         title_color=DARK, text_color=GRAY, title_size=14, text_size=12,
         border_color=None, border_top_color=None, border_top_width=3):
    shape = add_shape(slide, left, top, w, h, fill_color=fill)
    # top border accent
    if border_top_color:
        accent = add_shape(slide, left, top, w, Pt(border_top_width * 2), fill_color=border_top_color)
    ly = top + inch(0.18)
    if title:
        add_textbox(slide, left + inch(0.15), ly, w - inch(0.3), inch(0.38),
                    title, font_size=title_size, bold=True, color=title_color, font_name="맑은 고딕")
        ly += inch(0.35)
    if text_lines:
        for line in text_lines:
            add_textbox(slide, left + inch(0.15), ly, w - inch(0.3), inch(0.35),
                        line, font_size=text_size, color=text_color, font_name="맑은 고딕")
            ly += inch(0.28)

def table_header(slide, left, top, cols, col_widths, height=inch(0.38)):
    x = left
    for i, (col, cw) in enumerate(zip(cols, col_widths)):
        s = add_shape(slide, x, top, cw, height, fill_color=PRIMARY)
        add_textbox(slide, x + inch(0.08), top + inch(0.07), cw - inch(0.1), height,
                    col, font_size=11, bold=True, color=WHITE, font_name="맑은 고딕")
        x += cw

def table_row(slide, left, top, cells, col_widths, height=inch(0.34), even=False):
    x = left
    fill = RGBColor(0xF8, 0xFA, 0xFC) if even else WHITE
    for cell, cw in zip(cells, col_widths):
        s = add_shape(slide, x, top, cw, height, fill_color=fill)
        add_textbox(slide, x + inch(0.08), top + inch(0.05), cw - inch(0.1), height,
                    str(cell), font_size=10, color=DARK, font_name="맑은 고딕")
        x += cw

# ════════════════════════════════════════════════════════
# SLIDE 1 — Cover
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, DARK)
# gradient overlay
gradient_bg(s, DARK, PRIMARY_DARK)

add_textbox(s, inch(0.7), inch(0.3), inch(11.9), inch(0.4),
            "PRD v2.0  ·  PM팀 브레인스토밍 자료  ·  2026-05-07",
            font_size=12, color=RGBColor(0xAA, 0xBB, 0xCC), align=PP_ALIGN.CENTER)

add_textbox(s, inch(0.7), inch(1.0), inch(11.9), inch(1.8),
            "Cairn (케언)", font_size=68, bold=True, color=WHITE,
            align=PP_ALIGN.CENTER, font_name="맑은 고딕")

add_textbox(s, inch(0.7), inch(2.7), inch(11.9), inch(0.55),
            "지적장애인 생애주기별 초개인화 통합 지원 플랫폼",
            font_size=22, color=RGBColor(0xC0, 0xD0, 0xE8), align=PP_ALIGN.CENTER)

add_textbox(s, inch(0.7), inch(3.3), inch(11.9), inch(0.5),
            '"기록이 이어지면 삶이 이어진다"',
            font_size=20, bold=True, color=ACCENT, align=PP_ALIGN.CENTER)

# meta cards
meta = [
    ("대상", "경도~중증 지적장애인\n전체 스펙트럼"),
    ("플랫폼", "Web(Next.js) +\nMobile(Flutter 검토)"),
    ("수익 모델", "Freemium +\n기관 SaaS"),
    ("페르소나", "6개 (v2.0 확장)"),
]
card_w = inch(2.9)
for i, (k, v) in enumerate(meta):
    cx = inch(0.7) + i * (card_w + inch(0.08))
    shape = add_shape(s, cx, inch(4.2), card_w, inch(1.1),
                      fill_color=RGBColor(0x2D, 0x3F, 0x5A))
    add_textbox(s, cx + inch(0.1), inch(4.3), card_w - inch(0.2), inch(0.3),
                k, font_size=11, bold=True, color=ACCENT, font_name="맑은 고딕")
    add_textbox(s, cx + inch(0.1), inch(4.58), card_w - inch(0.2), inch(0.6),
                v, font_size=12, color=WHITE, font_name="맑은 고딕")

add_textbox(s, inch(0.7), inch(5.55), inch(11.9), inch(0.35),
            "총 38장  ·  전문가 PM팀 리뷰 완료",
            font_size=11, color=GRAY, align=PP_ALIGN.CENTER)

# ════════════════════════════════════════════════════════
# SLIDE 2 — Agenda
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, DARK)
tag(s, "목차", color=ACCENT)
title_text(s, "오늘 브레인스토밍 아젠다", color=WHITE, top=inch(0.85), font_size=28)

agenda = [
    ("01", "Why Cairn? — 문제 정의",      "슬라이드 3–6  ·  5가지 기회 영역"),
    ("02", "시장 기회 분석",               "슬라이드 7–9  ·  TAM/SAM/SOM + 경쟁사"),
    ("03", "6대 페르소나",                 "슬라이드 10–16  ·  당사자·보호자·전문가·활동지원사·교사"),
    ("04", "제품 전략",                   "슬라이드 17–21  ·  JTBD + Lean Canvas + GTM + Growth Loops"),
    ("05", "핵심 기능 요구사항",           "슬라이드 22–29  ·  Life-Log·AAC·IEP·AI 매칭·커뮤니티"),
    ("06", "권한·수익·프라이버시 모델",   "슬라이드 30–32  ·  Freemium + 카테고리 권한"),
    ("07", "리스크 · KPI · 미결 사항",    "슬라이드 33–35  ·  Pre-Mortem + OQ 12개"),
    ("08", "스테이크홀더 맵 + 로드맵",    "슬라이드 36–38  ·  브레인스토밍 질문"),
]
col = 0
for i, (num, title, sub) in enumerate(agenda):
    row = i % 4
    col = i // 4
    left = inch(0.5) + col * inch(6.4)
    top = inch(1.85) + row * inch(1.2)
    shape = add_shape(s, left, top, inch(6.2), inch(1.05),
                      fill_color=RGBColor(0x2D, 0x3F, 0x5A))
    # num badge
    num_s = add_shape(s, left + inch(0.12), top + inch(0.28), inch(0.45), inch(0.45),
                      fill_color=RGBColor(0x3D, 0x52, 0x70))
    add_textbox(s, left + inch(0.12), top + inch(0.3), inch(0.45), inch(0.38),
                num, font_size=12, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
    add_textbox(s, left + inch(0.65), top + inch(0.1), inch(5.4), inch(0.38),
                title, font_size=13, bold=True, color=WHITE, font_name="맑은 고딕")
    add_textbox(s, left + inch(0.65), top + inch(0.52), inch(5.4), inch(0.38),
                sub, font_size=10, color=GRAY, font_name="맑은 고딕")
slide_num(s, 2)

# ════════════════════════════════════════════════════════
# SLIDE 3 — Section 1 Divider
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, PRIMARY)
add_textbox(s, inch(0.7), inch(1.2), inch(11.9), inch(1.5),
            "01", font_size=110, bold=True, color=RGBColor(0x1A, 0x45, 0xA8),
            align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(2.5), inch(11.9), inch(0.45),
            "WHY CAIRN?", font_size=14, bold=True,
            color=RGBColor(0xC0, 0xD4, 0xF8), align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.0), inch(11.9), inch(0.9),
            "문제 정의 & 기회 영역", font_size=44, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.95), inch(11.9), inch(0.45),
            "지적장애인과 그 가족이 매일 겪는 5가지 구조적 문제",
            font_size=18, color=RGBColor(0xC0, 0xD4, 0xF8), align=PP_ALIGN.CENTER)
slide_num(s, 3)

# ════════════════════════════════════════════════════════
# SLIDE 4 — Core Problem
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "핵심 문제")
title_text(s, "22만 명의 지적장애인 — 기록이 단절된 삶", font_size=28)
subtitle_text(s, "당사자 22만 명  ·  보호자 44~66만 명  ·  전문가·지원인력 수만 명")

# 2 highlight boxes
for i, txt in enumerate([
    "🗂️  병원·학교·복지관 — 기관마다 다른 양식, 매번 처음부터 다시 설명해야 한다",
    "📋  IEP·병력·약물 기록이 수십 개 파일에 흩어져 찾는 데만 몇 시간"
]):
    lx = inch(0.7) + i * inch(6.1)
    shape = add_shape(s, lx, inch(2.25), inch(5.9), inch(0.85),
                      fill_color=RGBColor(0xEF, 0xF6, 0xFF))
    add_textbox(s, lx + inch(0.15), inch(2.35), inch(5.6), inch(0.65),
                txt, font_size=13, color=DARK, font_name="맑은 고딕")

# 3 problem cards
cards_data = [
    (DANGER, "😰", "보호자 소진", "22년 주 돌봄, 체력·정서적 한계.\n복약·행동 일지 수작업 반복"),
    (ACCENT, "🔇", "중증 당사자 자기표현 불가", "비언어적 의사소통,\nAAC 연동 앱 전무"),
    (PRIMARY, "🏛️", "복지 정보 비대칭", "518개소+ 지역 복지 자원,\n소득·등급별 급여 정보 파편화"),
]
for i, (col, icon, title, body) in enumerate(cards_data):
    lx = inch(0.7) + i * inch(4.15)
    shape = add_shape(s, lx, inch(3.35), inch(3.95), inch(2.5), fill_color=LIGHT)
    # top border
    add_shape(s, lx, inch(3.35), inch(3.95), Pt(8), fill_color=col)
    add_textbox(s, lx + inch(0.15), inch(3.55), inch(3.6), inch(0.5),
                icon + "  " + title, font_size=14, bold=True, color=DARK, font_name="맑은 고딕")
    add_textbox(s, lx + inch(0.15), inch(4.1), inch(3.6), inch(0.9),
                body, font_size=12, color=GRAY, font_name="맑은 고딕")
slide_num(s, 4)

# ════════════════════════════════════════════════════════
# SLIDE 5 — Opportunity Tree
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "OST — Teresa Torres Framework")
title_text(s, "5가지 기회 영역 (Opportunity Tree)", font_size=28)

opps = [
    (PRIMARY,    "1", "기록 연속성 부재",        "기관마다 재작성 반복 · 전환기 정보 단절 · 활동지원사 교체 시 현장 정보 소실"),
    (ACCENT,     "2", "정보 비대칭성",            "지역 복지 자원 실시간 접근 불가 · 소득·등급별 신청 가능 급여 파편화"),
    (DANGER,     "3", "보호자 소진",              "매일 행동 일지·복약 수작업 · 자조모임 채널 부재 · 전문가 소통 파편화"),
    (SECONDARY,  "4", "당사자 자기표현 제한",     "인지 수준 맞춤 UI 전무 · 중증 비언어 의사소통 지원 없음 · AAC 연동 앱 부재"),
    (PURPLE,     "5", "자기결정권 부재 ★ NEW",    "성인 당사자 기록 통제권이 보호자에 종속 · 보호자 사망 시 데이터 상속 방법 없음"),
]
for i, (col, num, title, desc) in enumerate(opps):
    ty = inch(1.85) + i * inch(1.02)
    shape = add_shape(s, inch(0.7), ty, inch(12.2), inch(0.88), fill_color=LIGHT)
    add_shape(s, inch(0.7), ty, Pt(8), inch(0.88), fill_color=col)
    # num badge
    nb = add_shape(s, inch(0.9), ty + inch(0.2), inch(0.42), inch(0.42), fill_color=col)
    add_textbox(s, inch(0.9), ty + inch(0.22), inch(0.42), inch(0.38),
                num, font_size=13, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
    add_textbox(s, inch(1.45), ty + inch(0.08), inch(4), inch(0.38),
                title, font_size=13, bold=True, color=DARK, font_name="맑은 고딕")
    add_textbox(s, inch(1.45), ty + inch(0.46), inch(10.8), inch(0.36),
                desc, font_size=11, color=GRAY, font_name="맑은 고딕")
slide_num(s, 5)

# ════════════════════════════════════════════════════════
# SLIDE 6 — Solution Map
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "Solution Map")
title_text(s, "기회 → 솔루션 매핑", font_size=28)

cols = ["기회 영역", "Cairn 솔루션", "핵심 기능"]
col_w = [inch(2.8), inch(2.5), inch(6.8)]
table_header(s, inch(0.5), inch(1.85), cols, col_w)

rows = [
    ("기록 연속성 부재", "통합 Life-Log", "생애주기 연속 기록, 멀티미디어, QR 응급카드, 사전 제승인"),
    ("정보 비대칭성", "AI 복지 매칭 엔진", "복지 로드맵, 하이브리드 DB 매칭, 신청 기한 알림"),
    ("보호자 소진", "스마트 알림 + 커뮤니티 허브", "복약 알림, 패턴 이상 경보, 자조모임 플랫폼"),
    ("당사자 자기표현", "Simple UI + AAC 연동", "이모지 기반 기분 기록, AAC API 연동, AI 콘텐츠 추천"),
    ("자기결정권 부재", "항목별 권한 위임 시스템", "카테고리 단위 공유 제어, 연령별 차등, 사전 제승인"),
]
for i, row in enumerate(rows):
    table_row(s, inch(0.5), inch(2.27) + i * inch(0.88), row, col_w, even=(i%2==1))
slide_num(s, 6)

# ════════════════════════════════════════════════════════
# SLIDE 7 — Section 2 Divider
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, GREEN_DARK)
add_textbox(s, inch(0.7), inch(1.2), inch(11.9), inch(1.5),
            "02", font_size=110, bold=True, color=RGBColor(0x05, 0x3A, 0x2A),
            align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(2.5), inch(11.9), inch(0.45),
            "MARKET OPPORTUNITY", font_size=14, bold=True,
            color=RGBColor(0x6E, 0xE7, 0xB7), align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.0), inch(11.9), inch(0.9),
            "시장 기회 분석", font_size=44, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.95), inch(11.9), inch(0.45),
            "TAM/SAM/SOM 분석  +  경쟁사 Battlecard",
            font_size=18, color=RGBColor(0x6E, 0xE7, 0xB7), align=PP_ALIGN.CENTER)
slide_num(s, 7)

# ════════════════════════════════════════════════════════
# SLIDE 8 — Market Size
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "Market Sizing")
title_text(s, "TAM / SAM / SOM", font_size=28)

mkt = [
    (PRIMARY,   "🌍  TAM",  "$12B",   "전 세계 지적·발달장애\n디지털 헬스 시장 (2025)", "연 14% 성장 · Global Market Insights"),
    (SECONDARY, "🇰🇷  SAM",  "₩3,200억", "국내 장애인 복지·에듀테크\n디지털 서비스 (2025)", "복지부 지출 × 디지털 전환률 적용"),
    (ACCENT,    "🎯  SOM",  "₩480억",  "국내 지적장애 SaaS 플랫폼\n(3년 내 목표)", "SAM × 15% × 10% (침투율)"),
]
for i, (col, label, num, desc, note) in enumerate(mkt):
    lx = inch(0.7) + i * inch(4.15)
    shape = add_shape(s, lx, inch(1.9), inch(3.95), inch(2.7), fill_color=col)
    add_textbox(s, lx + inch(0.15), inch(2.0), inch(3.6), inch(0.4),
                label, font_size=13, bold=True, color=WHITE, align=PP_ALIGN.CENTER, font_name="맑은 고딕")
    add_textbox(s, lx + inch(0.15), inch(2.38), inch(3.6), inch(0.7),
                num, font_size=36, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
    add_textbox(s, lx + inch(0.15), inch(3.1), inch(3.6), inch(0.6),
                desc, font_size=12, color=RGBColor(0xFF, 0xFF, 0xFF), align=PP_ALIGN.CENTER, font_name="맑은 고딕")
    add_textbox(s, lx + inch(0.15), inch(3.75), inch(3.6), inch(0.5),
                note, font_size=10, color=RGBColor(0xCC, 0xDD, 0xFF), align=PP_ALIGN.CENTER, font_name="맑은 고딕")

shape_hl = add_shape(s, inch(0.7), inch(4.8), inch(12.0), inch(0.85),
                     fill_color=RGBColor(0xEF, 0xF6, 0xFF))
add_textbox(s, inch(0.9), inch(4.9), inch(11.6), inch(0.65),
            "🏠  국내 지적장애 등록인 약 22만 명  ·  보호자 44~66만 명  ·  Freemium 전환 목표 10% = 6만 6천 유료 구독자",
            font_size=13, color=DARK, font_name="맑은 고딕")
slide_num(s, 8)

# ════════════════════════════════════════════════════════
# SLIDE 9 — Competitive Analysis
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "Competitive Battlecard")
title_text(s, "경쟁사 분석 — Cairn의 차별점", font_size=28)

cols = ["서비스", "국가", "강점", "약점", "Cairn 우위"]
col_w = [inch(1.5), inch(0.6), inch(2.7), inch(2.7), inch(5.1)]
table_header(s, inch(0.4), inch(1.85), cols, col_w)
# last col header green
shape_last = add_shape(s, inch(0.4) + sum(col_w[:4]), inch(1.85), col_w[4], inch(0.38),
                       fill_color=RGBColor(0x06, 0x5F, 0x46))
add_textbox(s, inch(0.4) + sum(col_w[:4]) + inch(0.08), inch(1.92),
            col_w[4] - inch(0.1), inch(0.38),
            "Cairn 우위", font_size=11, bold=True, color=WHITE, font_name="맑은 고딕")

rows = [
    ("Birdhouse", "🇺🇸", "ABA 데이터, 팀 협업", "복지 매칭 없음, 고가, 중증 지원 없음", "전 스펙트럼 + 복지 매칭 + 한국 법제"),
    ("AngelSense", "🇺🇸", "GPS 안전 추적", "기록 제한, $50+/월, AAC 없음", "종합 기록 + AAC 연동 + 커뮤니티"),
    ("꿈드림", "🇰🇷", "공공 서비스", "지적장애 특화 아님, 기록 없음", "지적장애 특화 + IEP/ITP 전용"),
    ("복지로", "🇰🇷", "공공 복지 포털", "개인화 없음, UI 복잡, 기록 불가", "AI 개인화 + 기록 통합 + Freemium"),
    ("하나 돌봄", "🇰🇷", "금융·복지 연계", "금융사 종속, 독립성 낮음", "금융 중립 + 오픈 생태계"),
]
for i, row in enumerate(rows):
    table_row(s, inch(0.4), inch(2.27) + i * inch(0.82), row, col_w, even=(i%2==1))
slide_num(s, 9)

# ════════════════════════════════════════════════════════
# SLIDE 10 — Section 3 Divider
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, PURPLE)
add_textbox(s, inch(0.7), inch(1.2), inch(11.9), inch(1.5),
            "03", font_size=110, bold=True, color=RGBColor(0x55, 0x1A, 0x8B),
            align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(2.5), inch(11.9), inch(0.45),
            "USER PERSONAS", font_size=14, bold=True,
            color=RGBColor(0xE9, 0xD5, 0xFF), align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.0), inch(11.9), inch(0.9),
            "6대 페르소나", font_size=44, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.95), inch(11.9), inch(0.45),
            "v2.0 — 중증 당사자, 활동지원사, 일반교사 신규 추가",
            font_size=18, color=RGBColor(0xE9, 0xD5, 0xFF), align=PP_ALIGN.CENTER)
slide_num(s, 10)

# ── 페르소나 슬라이드 공통 빌더 ────────────────────────
def persona_slide(num, tag_text, title_text_str, avatar, name, age, badges,
                  goals, access, perm, left_color=PRIMARY, new=False):
    s = new_slide()
    bg(s, WHITE)
    tag(s, tag_text + ("  ★ NEW" if new else ""))
    title_text(s, title_text_str, font_size=26)

    # left panel
    lp = add_shape(s, inch(0.5), inch(1.75), inch(2.6), inch(5.35), fill_color=left_color)
    add_textbox(s, inch(0.5), inch(2.0), inch(2.6), inch(0.7),
                avatar, font_size=44, color=WHITE, align=PP_ALIGN.CENTER)
    add_textbox(s, inch(0.5), inch(2.75), inch(2.6), inch(0.42),
                name, font_size=18, bold=True, color=WHITE, align=PP_ALIGN.CENTER, font_name="맑은 고딕")
    add_textbox(s, inch(0.5), inch(3.15), inch(2.6), inch(0.35),
                age, font_size=12, color=RGBColor(0xCC, 0xDD, 0xFF), align=PP_ALIGN.CENTER, font_name="맑은 고딕")
    for j, badge in enumerate(badges):
        by = inch(3.55) + j * inch(0.42)
        badge_shape = add_shape(s, inch(0.6), by, inch(2.4), inch(0.35),
                                fill_color=RGBColor(0x3D, 0x52, 0x70))
        add_textbox(s, inch(0.65), by + inch(0.04), inch(2.3), inch(0.32),
                    badge, font_size=11, color=WHITE, align=PP_ALIGN.CENTER, font_name="맑은 고딕")

    # right panels
    sections = [
        ("Goals (목표)", goals),
        ("접근성 요구사항", access),
        ("권한 구조", perm),
    ]
    for j, (hdr, lines) in enumerate(sections):
        ry = inch(1.75) + j * inch(1.78)
        rshape = add_shape(s, inch(3.3), ry, inch(9.6), inch(1.68), fill_color=LIGHT)
        add_textbox(s, inch(3.45), ry + inch(0.1), inch(9.3), inch(0.3),
                    hdr, font_size=11, bold=True, color=GRAY, font_name="맑은 고딕")
        for k, line in enumerate(lines):
            add_textbox(s, inch(3.5), ry + inch(0.42) + k * inch(0.37), inch(9.2), inch(0.35),
                        "→  " + line, font_size=11, color=DARK, font_name="맑은 고딕")
    slide_num(s, num)
    return s

# SLIDE 11 — 민준
persona_slide(11, "Persona 1 / 6", "경도 지적장애 당사자 — '민준' (22세)",
    "👦", "민준", "22세 · 경도 지적장애",
    ["🎓 특수학교 졸업", "📱 유튜브·음악 앱 익숙", "🏋️ 복지관 직업훈련 대기"],
    ["오늘 기분을 기록하고 좋아하는 요리 프로그램 신청하고 싶다",
     '"내가 스스로 할 수 있다"는 성취감', "친구들과 같은 프로그램 참여"],
    ["Simple UI 모드 — 대형 아이콘, 이모지, 2단계 메뉴 이하",
     "음성 안내 + VoiceOver/TalkBack 지원",
     "실수 방지: Undo 강조, 확인 다이얼로그"],
    ["18세 이상 → 자신의 일지는 비공개 기본값",
     "보호자와 공유 여부 직접 선택 가능"],
    left_color=PRIMARY)

# SLIDE 12 — 현서
persona_slide(12, "Persona 2 / 6", "중증 지적장애 당사자 — '현서' (15세)",
    "🧒", "현서", "15세 · 중증 지적장애",
    ["🔇 비언어적 의사소통", "🏫 특수학교 재학", "🎵 음악·촉감 자극 선호"],
    ["오늘 좋았던 것과 싫었던 것을 표현하고 싶다 (지원 하에)",
     "정기적인 기분 변화를 보호자·지원자가 파악하길 원한다",
     "내 감정이 기록되어 지원에 반영되는 경험"],
    ["AAC 앱(Snap Core First, Grid3) API 연동 또는 Open Symbols 상징 보드",
     "그림 상징 + 색상 코드 + 진동 피드백 조합",
     "지원자와 함께 사용하는 Co-use 모드"],
    ["보호자(법적 후견인)가 모든 기록 관리",
     "당사자는 기분/활동 선택만 가능 (입력 전용)"],
    left_color=PURPLE, new=True)

# SLIDE 13 — 김미영
persona_slide(13, "Persona 3 / 6", "보호자(부모) — '김미영' (52세)",
    "👩", "김미영", "52세 · 22년 주 돌봄자",
    ["😔 체력·정서 소진 호소", "📱 카카오·유튜브 수준", "👥 지역 장애인부모회"],
    ["① 복약 관리 및 알림 — 매일 반복 부담",
     "② 복지 급여 자동 안내 — 놓쳤을 때 피해 큼",
     "③ 기관-보호자 소통 채널 통합"],
    ["병원·학교에 자녀 정보를 제출해야 할 때",
     "전체 이력을 즉시 꺼내서 공유하고 싶다",
     "반복 설명 없이 새 전문가와 신뢰 관계 형성"],
    ["전체 관리자 권한 · 카테고리별 전문가 공유 설정",
     "사전 제승인: 자신의 사망·장기 입원 대비 지정 제승인자"],
    left_color=ORANGE_DARK)

# SLIDE 14 — 이수진
persona_slide(14, "Persona 4 / 6", "전문가(사회복지사) — '이수진' (34세)",
    "👩‍💼", "이수진", "34세 · 사회복지사",
    ["📋 담당 케이스 12명", "📊 엑셀·카카오·HWP 분리", "🏥 기관 보고서 병행"],
    ["기록은 엑셀, 소통은 카카오톡, 보고는 HWP — 모두 분리됨",
     "IEP 공동 작성 → 역할별 섹션 분리 관리 필요"],
    ["사회성·자립 영역 목표 입력",
     "생활 기술 평가 기록",
     "기관 보고서 자동 출력"],
    ["보호자가 부여한 카테고리(의료/행동로그/IEP)만 열람",
     "열람 시 타임스탬프 자동 기록"],
    left_color=GREEN_DARK)

# SLIDE 15 — 박지훈
persona_slide(15, "Persona 5 / 6", "활동지원사 — '박지훈' (28세)",
    "👨‍🦺", "박지훈", "28세 · 활동지원사",
    ["👥 담당 당사자 3명", "🔄 평균 6개월~1년 교체", "📱 현장 모바일 전용"],
    ["오늘 동행 중 특이 행동을 30초 안에 기록하고 싶다",
     "교체 시 당사자 정보를 빠르게 파악 (QR 응급카드)",
     "내 기록이 실제 지원팀에 활용된다는 신뢰"],
    ["현장 기록 전용 간소화 UI (1탭 행동로그 입력)",
     "오프라인 저장 필수 — 와이파이 없는 현장 다수"],
    ["보호자 부여 기간 동안 행동로그 입력 전용",
     "의료·IEP 기록 열람 불가",
     "인수인계: QR 응급카드 — Cairn 계정 불필요"],
    left_color=PRIMARY_DARK, new=True)

# SLIDE 16 — 오선생
persona_slide(16, "Persona 6 / 6", "일반교사(통합학급 담임) — '오선생' (38세)",
    "👩‍🏫", "오선생", "38세 · 초등 4학년 담임",
    ["🏫 통합학급 2명 포함", "🤝 특수교사와 협력", "📝 중간 전달자 역할"],
    ["수업 중 지적장애 학생 특이 행동을 간단히 기록",
     "특수교사에게 기록이 자동 전달",
     "별도 시스템 학습 부담 없이 현재 워크플로에 통합"],
    ["통합학급 관찰 일지 전용 뷰 (IEP 편집 권한 없음)",
     "기록 → 특수교사 자동 알림 연동",
     "NEIS PDF 내보내기로 학생 기초 정보 가져오기"],
    ["통합학급 관찰 일지만 열람·작성 가능",
     "의료·전체 IEP·행동로그(ABC) 접근 불가"],
    left_color=RGBColor(0x9D, 0x17, 0x4D), new=True)

# ════════════════════════════════════════════════════════
# SLIDE 17 — Section 4 Divider
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, RGBColor(0x7C, 0x2D, 0x12))
add_textbox(s, inch(0.7), inch(1.2), inch(11.9), inch(1.5),
            "04", font_size=110, bold=True, color=RGBColor(0x55, 0x1A, 0x00),
            align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(2.5), inch(11.9), inch(0.45),
            "PRODUCT STRATEGY", font_size=14, bold=True,
            color=RGBColor(0xFE, 0xD7, 0xAA), align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.0), inch(11.9), inch(0.9),
            "제품 전략", font_size=44, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.95), inch(11.9), inch(0.45),
            "JTBD  ·  Lean Canvas  ·  Beachhead  ·  GTM  ·  Growth Loops",
            font_size=18, color=RGBColor(0xFE, 0xD7, 0xAA), align=PP_ALIGN.CENTER)
slide_num(s, 17)

# ════════════════════════════════════════════════════════
# SLIDE 18 — JTBD
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "JTBD 6-Part Framework")
title_text(s, "Jobs-to-be-Done — 3가지 핵심 JTBD", font_size=27)

jtbd_data = [
    (ACCENT, "👩  보호자 JTBD", "김미영 (52세)",
     ["When: 병원·학교에 자녀 정보 제출 시",
      "I want to: 전체 이력을 즉시 공유",
      "So I can: 반복 설명 없이 신뢰 형성",
      "But: 기록이 수십 파일에 분산",
      "Core: 어느 기관이든 최선의 지원 확신"]),
    (PRIMARY, "👦  경도 당사자 JTBD", "민준 (22세)",
     ["When: 하루를 마치고 표현하고 싶을 때",
      "I want to: 기분·활동을 쉽게 기록",
      "So I can: 좋아하는 것을 나눌 수 있다",
      "But: 글쓰기 어렵고 앱이 복잡",
      "Core: '나도 내 이야기 할 수 있다' 자기효능감"]),
    (PURPLE, "🧒  중증 당사자 JTBD ★", "현서 (15세)",
     ["When: 활동지원사·교사와 함께 있을 때",
      "I want to: 그림 상징으로 기분 전달",
      "So I can: 감정이 기록되어 지원에 반영",
      "But: 말로 표현 어렵고 맞는 앱 없음",
      "Core: 내 신호가 주변에 이해받는 경험"]),
]
for i, (col, title, sub, items) in enumerate(jtbd_data):
    lx = inch(0.5) + i * inch(4.2)
    shape = add_shape(s, lx, inch(1.85), inch(4.0), inch(4.2), fill_color=LIGHT)
    add_shape(s, lx, inch(1.85), inch(4.0), Pt(8), fill_color=col)
    add_textbox(s, lx + inch(0.15), inch(1.98), inch(3.7), inch(0.38),
                title, font_size=13, bold=True, color=DARK, font_name="맑은 고딕")
    add_textbox(s, lx + inch(0.15), inch(2.38), inch(3.7), inch(0.3),
                sub, font_size=10, color=GRAY, font_name="맑은 고딕")
    for j, item in enumerate(items):
        add_textbox(s, lx + inch(0.15), inch(2.72) + j * inch(0.5), inch(3.7), inch(0.45),
                    item, font_size=11, color=DARK, font_name="맑은 고딕")

# highlight bar
shape_hl = add_shape(s, inch(0.5), inch(6.25), inch(12.3), inch(0.75),
                     fill_color=RGBColor(0xEF, 0xF6, 0xFF))
add_textbox(s, inch(0.65), inch(6.35), inch(12.0), inch(0.55),
            "🎯  전체 가치 제안: '경도부터 중증까지 전체 지적장애 스펙트럼의 전 생애주기 기록을 하나로 이어, AI로 최적의 복지·교육·사회 자원을 연결하는 디지털 돌봄 생태계'",
            font_size=11, color=DARK, font_name="맑은 고딕")
slide_num(s, 18)

# ════════════════════════════════════════════════════════
# SLIDE 19 — Lean Canvas
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "Lean Canvas v2.0")
title_text(s, "Lean Canvas", font_size=28)

# 9 cells layout
cells = [
    # (left, top, width, height, fill, header, body)
    (inch(0.4), inch(1.75), inch(2.5), inch(2.4), LIGHT,
     "Problem",
     "① 생애주기 기록 분산·단절\n② 복지 자원 정보 비대칭\n③ 보호자 일상 돌봄 소진\n④ 중증 당사자 표현 도구 부재\n⑤ 성인 자기결정권 미보장"),
    (inch(2.95), inch(1.75), inch(2.5), inch(2.4), PRIMARY,
     "Unique Value Proposition",
     "전체 스펙트럼 연속 기록\n+ AAC 연동\n+ AI 맞춤 복지 매칭\n+ 카테고리별 자기결정\n— 국내 유일 —"),
    (inch(5.5), inch(1.75), inch(2.5), inch(2.4), LIGHT,
     "Solution",
     "Life-Log\nAAC API 연동\nAI 매칭 엔진(하이브리드 DB)\nCommunity Hub\n권한 위임 시스템"),
    (inch(8.05), inch(1.75), inch(2.5), inch(2.4), LIGHT,
     "Customer Segments",
     "주요: 지적장애 보호자(부모)\n\n부수: 당사자(전 스펙트럼),\n전문가, 기관 운영자,\n활동지원사"),
    (inch(10.6), inch(1.75), inch(2.5), inch(2.4), LIGHT,
     "Channels",
     "장애인부모회 네트워크\n특수교사 커뮤니티\n복지관 파트너십\nSNS · 앱스토어 ASO\nAAC 치료사 네트워크"),
    (inch(0.4), inch(4.2), inch(4.0), inch(2.7), LIGHT,
     "Key Metrics",
     "WAU · 보호자 기록 입력 시간\n복지 매칭 전환율 · D7/D30 리텐션\n당사자 직접 사용률\n활동지원사 행동로그 건수"),
    (inch(4.45), inch(4.2), inch(2.5), inch(2.7), LIGHT,
     "Revenue Streams",
     "Freemium: 무료(50건)\n유료 ₩9,900/월\n기관 SaaS ₩50,000/월\n공익 보조금 (초기)"),
    (inch(7.0), inch(4.2), inch(2.5), inch(2.7), LIGHT,
     "Cost Structure",
     "개발 인건비\nFlutter/클라우드\n법무·컴플라이언스\nAAC API 계약\n복지 DB 운영"),
    (inch(9.55), inch(4.2), inch(3.55), inch(2.7), LIGHT,
     "Unfair Advantage",
     "PwD-Inclusive 설계\n국내 복지 DB 선점\nAAC 생태계 연결\n커뮤니티 네트워크"),
]
for left, top, w, h, fill, hdr, body in cells:
    shape = add_shape(s, left, top, w, h, fill_color=fill)
    hdr_color = WHITE if fill == PRIMARY else PRIMARY
    add_textbox(s, left + inch(0.1), top + inch(0.08), w - inch(0.2), inch(0.3),
                hdr, font_size=10, bold=True, color=hdr_color, font_name="맑은 고딕")
    body_color = WHITE if fill == PRIMARY else DARK
    add_textbox(s, left + inch(0.1), top + inch(0.42), w - inch(0.2), h - inch(0.5),
                body, font_size=10, color=body_color, font_name="맑은 고딕")
slide_num(s, 19)

# ════════════════════════════════════════════════════════
# SLIDE 20 — Beachhead + GTM
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "Beachhead (Geoffrey Moore) + GTM")
title_text(s, "초기 시장 집중 전략", font_size=28)

bh_shape = add_shape(s, inch(0.5), inch(1.8), inch(12.3), inch(0.65),
                     fill_color=RGBColor(0xEF, 0xF6, 0xFF))
add_textbox(s, inch(0.65), inch(1.88), inch(12.0), inch(0.5),
            "🎯  Beachhead: '학령기(7~18세) 지적장애 자녀를 둔 30~50대 보호자 — IEP 진행 중, 수도권 거주'",
            font_size=13, bold=True, color=DARK, font_name="맑은 고딕")

# Expansion path
phases = [
    (PRIMARY, "Phase 1", "학령기 지적장애 보호자 (수도권)"),
    (SECONDARY, "Phase 2", "영유아 초기 진단 + 성인 전환기 + 활동지원사 온보딩"),
    (ACCENT, "Phase 3", "발달장애 전체(자폐 포함) + 지방 확산 + AAC 생태계"),
    (PURPLE, "Phase 4", "복지 기관 SaaS + 정부 연계 API + 교육부 파트너십"),
]
for i, (col, ph, desc) in enumerate(phases):
    py = inch(2.65) + i * inch(0.78)
    shape = add_shape(s, inch(0.5), py, inch(5.5), inch(0.65), fill_color=LIGHT)
    add_shape(s, inch(0.5), py, Pt(8), inch(0.65), fill_color=col)
    add_textbox(s, inch(0.7), py + inch(0.05), inch(1.1), inch(0.35),
                ph, font_size=12, bold=True, color=col, font_name="맑은 고딕")
    add_textbox(s, inch(1.85), py + inch(0.1), inch(4.1), inch(0.45),
                desc, font_size=11, color=DARK, font_name="맑은 고딕")

# GTM Table
gtm_title = add_textbox(s, inch(6.4), inch(2.55), inch(6.4), inch(0.35),
                        "GTM 초기 전술 (0~6개월)", font_size=14, bold=True,
                        color=DARK, font_name="맑은 고딕")
gtm_rows = [
    ("특수학교 3~5개교 파일럿", "초기 사용자 300명"),
    ("장애인부모 유튜버 협업", "인지도·신뢰 구축"),
    ("복지관 오프라인 강연", "직접 온보딩 50명/회"),
    ("특수교사 네트워크", "전문가 유입 → 보호자 추천"),
    ("AAC 치료사 네트워크", "중증 가족 세그먼트 진입"),
]
table_header(s, inch(6.4), inch(2.95), ["채널", "목표"], [inch(4.0), inch(2.3)])
for i, (ch, goal) in enumerate(gtm_rows):
    table_row(s, inch(6.4), inch(3.37) + i * inch(0.68), [ch, goal],
              [inch(4.0), inch(2.3)], even=(i%2==1))
slide_num(s, 20)

# ════════════════════════════════════════════════════════
# SLIDE 21 — Growth Loops
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, DARK)
tag(s, "Growth Loops", color=ACCENT)
title_text(s, "성장 루프 설계", color=WHITE, font_size=28)

loops = [
    (ACCENT, "🔄  Viral Loop",
     ["보호자 A 사용",
      "→ 자조모임 개설·초대",
      "→ 보호자 B 가입",
      "→ 전문가 C 초대",
      "→ 기관 SaaS 구독",
      "→ 기관이 활동지원사 앱 안내",
      "→ 활동지원사가 다른 당사자 가족 추천",
      "↩ 새 보호자 유입"]),
    (SECONDARY, "🔄  AAC Loop  ★ NEW",
     ["중증 당사자 활동지원사 사용",
      "→ AAC 앱(Snap Core First 등) 연동 확인",
      "→ AAC 치료사 추천",
      "→ 치료사가 다른 중증 가족 소개",
      "↩ 중증 세그먼트 확장",
      "",
      "💡 AAC 생태계 연결이 경쟁사가 복제하기",
      "   어려운 커뮤니티 해자(Moat)를 형성한다"]),
]
for i, (col, title, items) in enumerate(loops):
    lx = inch(0.6) + i * inch(6.3)
    shape = add_shape(s, lx, inch(1.75), inch(6.1), inch(5.3),
                      fill_color=RGBColor(0x2D, 0x3F, 0x5A))
    add_textbox(s, lx + inch(0.2), inch(1.88), inch(5.7), inch(0.4),
                title, font_size=15, bold=True, color=col, font_name="맑은 고딕")
    for j, item in enumerate(items):
        add_textbox(s, lx + inch(0.2), inch(2.35) + j * inch(0.45), inch(5.7), inch(0.42),
                    item, font_size=12, color=WHITE, font_name="맑은 고딕")
slide_num(s, 21)

# ════════════════════════════════════════════════════════
# SLIDE 22 — Section 5 Divider
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, RGBColor(0x1E, 0x3A, 0x5F))
add_textbox(s, inch(0.7), inch(1.2), inch(11.9), inch(1.5),
            "05", font_size=110, bold=True, color=RGBColor(0x12, 0x2A, 0x4A),
            align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(2.5), inch(11.9), inch(0.45),
            "CORE FEATURES", font_size=14, bold=True,
            color=RGBColor(0xBF, 0xDB, 0xFF), align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.0), inch(11.9), inch(0.9),
            "핵심 기능 요구사항", font_size=44, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.95), inch(11.9), inch(0.45),
            "Life-Log  ·  AAC  ·  IEP  ·  AI 매칭  ·  커뮤니티  ·  QR 응급카드",
            font_size=18, color=RGBColor(0xBF, 0xDB, 0xFF), align=PP_ALIGN.CENTER)
slide_num(s, 22)

# ════════════════════════════════════════════════════════
# SLIDE 23 — Life-Log
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "FR-01")
title_text(s, "통합 Life-Log — 생애주기 연속 기록", font_size=26)

cols = ["기능", "상세", "우선순위"]
col_w = [inch(2.5), inch(8.0), inch(1.6)]
table_header(s, inch(0.5), inch(1.82), cols, col_w)
life_rows = [
    ("생애주기 연속 기록", "영유아→학령기→성인 전환→성인기 Append-Only", "P0"),
    ("멀티미디어 입력", "텍스트·사진·영상(5분)·음성", "P0"),
    ("오프라인 모드", "행동로그·복약체크·기분기록 로컬 저장 후 동기화", "P0"),
    ("QR 응급카드", "혈액형·알레르기·응급연락처 즉시 조회 (계정 없이)", "P0"),
    ("PDF 내보내기", "기관 제출용, 병원 공유용", "P0"),
    ("NEIS PDF 가져오기", "NEIS 출력 PDF에서 학생 기본 정보 파싱·입력 보조", "P1"),
    ("사전 제승인 설정", "보호자 사망 대비 제승인자 지정 및 자동 이전", "P1"),
]
for i, row in enumerate(life_rows):
    table_row(s, inch(0.5), inch(2.24) + i * inch(0.65), row, col_w, even=(i%2==1))

for i, (col, icon, title, body) in enumerate([
    (PRIMARY, "📱", "오프라인 우선", "현장 활동지원사·보호자 — 네트워크 없이도 핵심 기록 입력"),
    (SECONDARY, "🔗", "QR 응급카드", "계정 없이 QR 스캔 → 3초 내 응급 정보 조회"),
    (ACCENT, "🔒", "사전 제승인", "보호자 사망·장기 입원 대비. 법무 검토 필수 (OQ-08)"),
]):
    lx = inch(0.5) + i * inch(4.1)
    shape = add_shape(s, lx, inch(6.55), inch(3.9), inch(0.75), fill_color=LIGHT)
    add_shape(s, lx, inch(6.55), inch(3.9), Pt(6), fill_color=col)
    add_textbox(s, lx + inch(0.15), inch(6.62), inch(3.6), inch(0.32),
                icon + "  " + title, font_size=12, bold=True, color=DARK, font_name="맑은 고딕")
    add_textbox(s, lx + inch(0.15), inch(6.92), inch(3.6), inch(0.3),
                body, font_size=10, color=GRAY, font_name="맑은 고딕")
slide_num(s, 23)

# ════════════════════════════════════════════════════════
# SLIDE 24 — AAC
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "FR-02  ★ NEW")
title_text(s, "AAC 연동 — Simple UI v2 (중증 당사자 지원)", font_size=26)

cols = ["기능", "상세", "우선순위"]
col_w = [inch(2.0), inch(6.5), inch(1.2)]
table_header(s, inch(0.5), inch(1.82), cols, col_w)
aac_rows = [
    ("AAC API 연동", "Open Symbols 기반 그림 상징 보드 내장, Snap Core First·Grid3 딥링크", "P1"),
    ("Co-use 모드", "지원자와 함께 사용하는 협력 입력 모드", "P1"),
    ("상징 커스터마이징", "당사자 선호 상징 추가·재배열", "P2"),
]
for i, row in enumerate(aac_rows):
    table_row(s, inch(0.5), inch(2.24) + i * inch(0.68), row, col_w, even=(i%2==1))

# Strategy box
strat = add_shape(s, inch(0.5), inch(3.9), inch(9.8), inch(1.5),
                  fill_color=RGBColor(0xF3, 0xE8, 0xFF))
add_textbox(s, inch(0.65), inch(3.98), inch(9.5), inch(0.32),
            "연동 전략", font_size=12, bold=True, color=PURPLE, font_name="맑은 고딕")
add_textbox(s, inch(0.65), inch(4.3), inch(9.5), inch(1.0),
            "① Open Symbols (오픈소스) — 즉시 내장 가능, 무료\n② Snap Core First / Grid3 — 딥링크 연동, 계약 필요 (OQ-10)\n③ 폴백: 계약 실패 시 Open Symbols만으로 MVP 가능",
            font_size=12, color=DARK, font_name="맑은 고딕")

# Co-use scenario box
couse = add_shape(s, inch(0.5), inch(5.55), inch(9.8), inch(1.55),
                  fill_color=LIGHT)
add_textbox(s, inch(0.65), inch(5.63), inch(9.5), inch(0.32),
            "Co-use 모드 시나리오", font_size=12, bold=True, color=DARK, font_name="맑은 고딕")
add_textbox(s, inch(0.65), inch(5.98), inch(9.5), inch(0.95),
            "① 활동지원사가 기기 켜줌  →  ② 현서(당사자)가 그림 상징 선택  →  ③ 지원사가 '맞아요?' 확인  →  ④ 저장 → 보호자·특수교사 자동 공유",
            font_size=12, color=DARK, font_name="맑은 고딕")

# Access criteria
shape_ac = add_shape(s, inch(10.4), inch(1.82), inch(2.75), inch(5.3), fill_color=LIGHT)
add_textbox(s, inch(10.5), inch(1.92), inch(2.55), inch(0.32),
            "접근성 기준", font_size=12, bold=True, color=DARK, font_name="맑은 고딕")
for j, line in enumerate(["AAC 상징 보드 → 저장 2탭 이내", "WCAG 2.1 AA 명암비 4.5:1+", "진동 피드백 + 색상 코드 조합", "Co-use 모드 정상 동작 검증"]):
    add_textbox(s, inch(10.5), inch(2.3) + j * inch(0.5), inch(2.55), inch(0.45),
                "→  " + line, font_size=11, color=DARK, font_name="맑은 고딕")
slide_num(s, 24)

# ════════════════════════════════════════════════════════
# SLIDE 25 — IEP/ITP
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "FR-03")
title_text(s, "IEP·ITP 공동 작성 시스템", font_size=28)

cols = ["역할", "편집 가능 섹션"]
col_w = [inch(2.5), inch(9.8)]
table_header(s, inch(0.5), inch(1.82), cols, col_w)
iep_rows = [
    ("특수교사", "교육 목표, 성취 기준, 평가 방법, 전환 계획"),
    ("사회복지사", "자립 기술, 지역사회 참여, 전환 지원"),
    ("치료사", "치료 영역별 현행 수준 및 목표"),
    ("보호자", "가정 관찰 내용, 우선 지원 요청"),
    ("일반교사", "통합학급 관찰 일지 (IEP 목표 편집 불가)"),
]
for i, row in enumerate(iep_rows):
    table_row(s, inch(0.5), inch(2.24) + i * inch(0.72), row, col_w, even=(i%2==1))

for i, (col, title, body) in enumerate([
    (DANGER, "현재 문제", "엑셀 + 카카오톡 + HWP 분리 운영\n→ 정보 불일치, 버전 혼선, 중복 작업"),
    (SECONDARY, "Cairn 해결", "역할별 편집 섹션 분리 + 실시간 동기화\n+ 보호자 승인 후 잠금 + 기관 보고서 자동 출력"),
    (ACCENT, "NEIS 연계", "단기: NEIS PDF 가져오기 지원\n장기: 교육부 MOU 추진 (OQ-12)"),
]):
    lx = inch(0.5) + i * inch(4.1)
    shape = add_shape(s, lx, inch(5.9), inch(3.9), inch(1.2), fill_color=LIGHT)
    add_shape(s, lx, inch(5.9), inch(3.9), Pt(6), fill_color=col)
    add_textbox(s, lx + inch(0.15), inch(5.98), inch(3.6), inch(0.32),
                title, font_size=12, bold=True, color=DARK, font_name="맑은 고딕")
    add_textbox(s, lx + inch(0.15), inch(6.32), inch(3.6), inch(0.7),
                body, font_size=11, color=GRAY, font_name="맑은 고딕")
slide_num(s, 25)

# ════════════════════════════════════════════════════════
# SLIDE 26 — AI Matching
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "FR-04")
title_text(s, "AI 복지 매칭 엔진 — 하이브리드 DB", font_size=26)

ai_cards = [
    (PRIMARY, "🏛️", "공공 API", "복지로 API · 지자체 코드로아 API\n주기적 동기화"),
    (SECONDARY, "🏢", "기관 UGC", "기관 운영자 직접 등록\n→ 운영팀 승인 후 게시"),
    (ACCENT, "🤖", "AI 매칭", "당사자 프로파일(DABS·IEP·선호)\n× 복지 DB 매칭"),
    (PURPLE, "🔔", "신청 알림", "연간 급여 신청 기간\n캘린더 자동 등록·알림"),
]
for i, (col, icon, title, body) in enumerate(ai_cards):
    lx = inch(0.5) + i * inch(3.1)
    shape = add_shape(s, lx, inch(1.75), inch(2.95), inch(1.9), fill_color=col)
    add_textbox(s, lx + inch(0.15), inch(1.85), inch(2.65), inch(0.4),
                icon + "  " + title, font_size=13, bold=True, color=WHITE, font_name="맑은 고딕")
    add_textbox(s, lx + inch(0.15), inch(2.28), inch(2.65), inch(1.2),
                body, font_size=11, color=WHITE, font_name="맑은 고딕")

cols = ["기능", "무료 (Freemium)", "유료 (₩9,900/월)"]
col_w = [inch(3.5), inch(4.2), inch(4.5)]
table_header(s, inch(0.5), inch(3.88), cols, col_w)
ai_rows = [
    ("AI 복지 매칭", "기본 5개 추천", "완전 개인화 + 상세 로드맵"),
    ("패턴 분석 알림", "없음", "포함 (행동 이상·복약 패턴)"),
]
for i, row in enumerate(ai_rows):
    table_row(s, inch(0.5), inch(4.3) + i * inch(0.7), row, col_w, even=(i%2==1))

shape_hl = add_shape(s, inch(0.5), inch(5.85), inch(12.3), inch(0.75),
                     fill_color=RGBColor(0xEC, 0xFF, 0xF5))
add_textbox(s, inch(0.65), inch(5.95), inch(12.0), inch(0.55),
            "🔑  핵심 기술 과제: 룰 기반 폴백 + 추천 근거 투명 공개 + 피드백 루프 → AI 추천 품질 확보",
            font_size=13, color=RGBColor(0x06, 0x4E, 0x3B), font_name="맑은 고딕")
slide_num(s, 26)

# ════════════════════════════════════════════════════════
# SLIDE 27 — Community Hub
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "FR-05")
title_text(s, "커뮤니티 허브 — 돌봄의 고립 해소", font_size=26)

comm_cards = [
    (PRIMARY, "👥", "자조모임 플랫폼", "지역·연령·장애 유형별 모임 개설,\n초대, 온라인 모임 지원"),
    (SECONDARY, "🎓", "VOD 교육", "복지 제도 설명, 행동 지원 기술,\n진로 탐색 콘텐츠"),
    (ACCENT, "🤝", "선배 보호자 멘토링", "같은 경험을 가진 선배 부모와\n1:1 연결, 정보 공유"),
]
for i, (col, icon, title, body) in enumerate(comm_cards):
    lx = inch(0.5) + i * inch(4.15)
    shape = add_shape(s, lx, inch(1.75), inch(3.95), inch(2.2), fill_color=LIGHT)
    add_shape(s, lx, inch(1.75), inch(3.95), Pt(8), fill_color=col)
    add_textbox(s, lx + inch(0.15), inch(1.9), inch(3.65), inch(0.45),
                icon + "  " + title, font_size=14, bold=True, color=DARK, font_name="맑은 고딕")
    add_textbox(s, lx + inch(0.15), inch(2.42), inch(3.65), inch(1.3),
                body, font_size=12, color=GRAY, font_name="맑은 고딕")

for i, (col, title, body) in enumerate([
    (PRIMARY, "Freemium 구분", "무료: 읽기만 가능\n유료: 모임 개설·참여, 멘토링 신청"),
    (DANGER, "Pre-Mortem: 기관 참여 저조", "예방: 파일럿 3개소 선 확보 + 무료 구독 6개월 제공\n+ 관리자 온보딩 전담팀"),
]):
    lx = inch(0.5) + i * inch(6.2)
    shape = add_shape(s, lx, inch(4.2), inch(5.9), inch(1.15), fill_color=LIGHT)
    add_shape(s, lx, inch(4.2), inch(5.9), Pt(6), fill_color=col)
    add_textbox(s, lx + inch(0.15), inch(4.3), inch(5.6), inch(0.32),
                title, font_size=12, bold=True, color=DARK, font_name="맑은 고딕")
    add_textbox(s, lx + inch(0.15), inch(4.65), inch(5.6), inch(0.65),
                body, font_size=11, color=GRAY, font_name="맑은 고딕")
slide_num(s, 27)

# ════════════════════════════════════════════════════════
# SLIDE 28 — QR Emergency Card
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "FR-06")
title_text(s, "QR 응급카드 & 활동지원사 지원", font_size=28)

qr_items = [
    (PRIMARY, "1", "QR 응급카드 생성", "혈액형·알레르기·응급연락처·복약 중 약물\n— 계정 없이 스캔 가능"),
    (SECONDARY, "2", "활동지원사 30초 기록", "현장 간소화 UI → 사진+텍스트 행동로그\n30초 내 입력 + 오프라인 저장"),
    (ACCENT, "3", "인수인계 QR", "교체 시 QR 스캔만으로 응급 정보 확인\n— Cairn 계정 없이도 가능"),
]
for i, (col, num, title, body) in enumerate(qr_items):
    ty = inch(1.8) + i * inch(1.35)
    shape = add_shape(s, inch(0.5), ty, inch(8.0), inch(1.2), fill_color=LIGHT)
    add_shape(s, inch(0.5), ty, Pt(8), inch(1.2), fill_color=col)
    nb = add_shape(s, inch(0.7), ty + inch(0.35), inch(0.42), inch(0.42), fill_color=col)
    add_textbox(s, inch(0.7), ty + inch(0.37), inch(0.42), inch(0.38),
                num, font_size=13, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
    add_textbox(s, inch(1.25), ty + inch(0.1), inch(7.1), inch(0.38),
                title, font_size=13, bold=True, color=DARK, font_name="맑은 고딕")
    add_textbox(s, inch(1.25), ty + inch(0.52), inch(7.1), inch(0.6),
                body, font_size=11, color=GRAY, font_name="맑은 고딕")

# QR card visual
qr_box = add_shape(s, inch(8.8), inch(1.75), inch(4.2), inch(5.3),
                   fill_color=DARK)
add_textbox(s, inch(8.8), inch(2.0), inch(4.2), inch(0.6),
            "📱  QR 응급카드", font_size=15, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
card_inner = add_shape(s, inch(9.1), inch(2.65), inch(3.6), inch(3.5),
                       fill_color=RGBColor(0x2D, 0x3F, 0x5A))
info_lines = ["👦 민준 (22세)", "🩸 혈액형: B형", "⚠️ 알레르기: 페니실린",
              "💊 복약: 리스페리돈 1mg", "📞 응급연락처: 010-XXXX", "🏥 주치의: 서울 × 의원"]
for j, line in enumerate(info_lines):
    add_textbox(s, inch(9.2), inch(2.78) + j * inch(0.5), inch(3.3), inch(0.45),
                line, font_size=12, color=WHITE, font_name="맑은 고딕")
add_textbox(s, inch(8.8), inch(6.2), inch(4.2), inch(0.35),
            "계정 없이 3초 내 조회", font_size=11, color=GRAY, align=PP_ALIGN.CENTER)
slide_num(s, 28)

# ════════════════════════════════════════════════════════
# SLIDE 29 — Test Scenarios
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "핵심 테스트 시나리오")
title_text(s, "9대 사용자 여정 테스트", font_size=28)

cols = ["ID", "사용자", "시나리오", "성공 기준"]
col_w = [inch(0.6), inch(1.5), inch(7.0), inch(3.0)]
table_header(s, inch(0.4), inch(1.82), cols, col_w)
test_rows = [
    ("TS-01", "신규 보호자", "회원가입 → 자녀 프로파일 → 병력 입력 → PDF 내보내기", "15분 이내, 오류 없음"),
    ("TS-02", "보호자", "복약 등록 → 알림 수신 → 복용 체크 → 주간 통계", "알림 정확도 100%"),
    ("TS-04", "경도 당사자", "Simple UI → 이모지 기분 선택 → 음성 메모 → 저장", "3탭 이내, 음성 인식 90%+"),
    ("TS-05", "중증 당사자 ★", "AAC 상징 보드 → 그림 선택 → 저장 → 지원자 확인", "2탭 이내, Co-use 정상"),
    ("TS-06", "전문가", "권한 수락 → IEP 공동 편집 → 보호자 공유", "열람 로그 자동 기록"),
    ("TS-07", "활동지원사 ★", "현장 행동 로그 입력 → 오프라인 저장 → 동기화", "30초 이내 입력 완료"),
    ("TS-08", "일반교사 ★", "통합학급 관찰 일지 입력 → 특수교사 자동 알림", "5분 이내 완료"),
    ("TS-09", "보호자", "QR 응급카드 생성 → 비계정 QR 스캔 → 응급 정보 확인", "계정 없이 3초 내 조회"),
]
for i, row in enumerate(test_rows):
    table_row(s, inch(0.4), inch(2.24) + i * inch(0.64), row, col_w, even=(i%2==1))
slide_num(s, 29)

# ════════════════════════════════════════════════════════
# SLIDE 30 — Section 6 Divider
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, RGBColor(0x1F, 0x29, 0x37))
add_textbox(s, inch(0.7), inch(1.2), inch(11.9), inch(1.5),
            "06", font_size=110, bold=True, color=RGBColor(0x12, 0x18, 0x22),
            align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(2.5), inch(11.9), inch(0.45),
            "MODEL DESIGN", font_size=14, bold=True,
            color=RGBColor(0x94, 0xA3, 0xB8), align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.0), inch(11.9), inch(0.9),
            "권한 · 수익 · 프라이버시 모델", font_size=38, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.95), inch(11.9), inch(0.45),
            "카테고리별 권한 위임  +  Freemium  +  연령별 프라이버시 차등",
            font_size=18, color=RGBColor(0x94, 0xA3, 0xB8), align=PP_ALIGN.CENTER)
slide_num(s, 30)

# ════════════════════════════════════════════════════════
# SLIDE 31 — Permission Model
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "Permission Model v2.0")
title_text(s, "카테고리 단위 권한 체계", font_size=27)

cols = ["카테고리", "보호자", "전문가", "활동지원사", "일반교사", "당사자(18세+)"]
col_w = [inch(1.8), inch(1.6), inch(2.2), inch(1.6), inch(1.4), inch(3.5)]
table_header(s, inch(0.3), inch(1.82), cols, col_w)
perm_rows = [
    ("의료·약물", "전체 관리", "열람(기간 한정)", "응급카드만", "없음", "자신 기록 공개 선택"),
    ("IEP/ITP", "전체 관리", "분업 편집(역할별)", "없음", "관찰일지만", "열람"),
    ("행동로그(ABC)", "전체 관리", "열람", "입력(전용 UI)", "없음", "비공개 기본(선택 공개)"),
    ("커뮤니티", "전체 관리", "없음", "없음", "없음", "독립 참여"),
]
for i, row in enumerate(perm_rows):
    table_row(s, inch(0.3), inch(2.24) + i * inch(0.7), row, col_w, even=(i%2==1))

for i, (col, title, body) in enumerate([
    (ACCENT, "연령별 프라이버시 차등",
     "18세 미만 → 보호자 열람 가능 (기본 공개)\n18세 이상 → 당사자 비공개 (기본 비공개)"),
    (DANGER, "사전 제승인 (OQ-08)",
     "보호자 사망·장기 입원 대비\n앱 내 '긴급 계획' 섹션에서 1~3인 지정 + 활성화 조건 정의\n법적 검토 필수"),
]):
    lx = inch(0.3) + i * inch(6.3)
    shape = add_shape(s, lx, inch(5.25), inch(6.0), inch(1.5), fill_color=LIGHT)
    add_shape(s, lx, inch(5.25), inch(6.0), Pt(6), fill_color=col)
    add_textbox(s, lx + inch(0.15), inch(5.35), inch(5.7), inch(0.32),
                title, font_size=12, bold=True, color=DARK, font_name="맑은 고딕")
    add_textbox(s, lx + inch(0.15), inch(5.7), inch(5.7), inch(1.0),
                body, font_size=11, color=GRAY, font_name="맑은 고딕")
slide_num(s, 31)

# ════════════════════════════════════════════════════════
# SLIDE 32 — Freemium
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "Revenue Model")
title_text(s, "Freemium 기능 경계 & 수익 구조", font_size=27)

cols = ["기능", "무료", "유료 (₩9,900/월)"]
col_w = [inch(3.2), inch(4.0), inch(5.0)]
table_header(s, inch(0.5), inch(1.82), cols, col_w)
freq_rows = [
    ("Life-Log 기록", "최대 50건", "무제한"),
    ("의료 기록", "✓ 포함", "✓ 포함"),
    ("복약 알림", "✓ 포함", "✓ 포함"),
    ("PDF 내보내기", "월 2회", "무제한"),
    ("AI 복지 매칭", "기본 5개 추천", "완전 개인화 + 상세 로드맵"),
    ("패턴 분석 알림", "✕ 없음", "✓ 포함"),
    ("커뮤니티", "읽기만", "모임 개설·참여"),
    ("권한 위임", "1명", "무제한"),
]
for i, row in enumerate(freq_rows):
    table_row(s, inch(0.5), inch(2.24) + i * inch(0.62), row, col_w, even=(i%2==1))

for i, (col, num, label) in enumerate([
    (PRIMARY, "₩9,900", "개인 유료 / 월"),
    (SECONDARY, "₩50,000", "기관 SaaS / 월"),
    (ACCENT, "OQ-11", "무료 50건 만료 방식\n미결 사항"),
]):
    lx = inch(0.5) + i * inch(4.1)
    shape = add_shape(s, lx, inch(7.1), inch(3.9), inch(0.95), fill_color=LIGHT)
    add_shape(s, lx, inch(7.1), inch(3.9), Pt(6), fill_color=col)
    add_textbox(s, lx + inch(0.15), inch(7.18), inch(3.6), inch(0.42),
                num, font_size=22, bold=True, color=col, font_name="맑은 고딕")
    add_textbox(s, lx + inch(0.15), inch(7.62), inch(3.6), inch(0.35),
                label, font_size=11, color=GRAY, font_name="맑은 고딕")
slide_num(s, 32)

# ════════════════════════════════════════════════════════
# SLIDE 33 — Section 7 Divider
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, RGBColor(0x7F, 0x1D, 0x1D))
add_textbox(s, inch(0.7), inch(1.2), inch(11.9), inch(1.5),
            "07", font_size=110, bold=True, color=RGBColor(0x55, 0x0A, 0x0A),
            align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(2.5), inch(11.9), inch(0.45),
            "RISK & METRICS", font_size=14, bold=True,
            color=RGBColor(0xFE, 0xCA, 0xCA), align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.0), inch(11.9), inch(0.9),
            "리스크 · KPI · 미결 사항", font_size=44, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.95), inch(11.9), inch(0.45),
            "Pre-Mortem 8가지  ·  성공 지표 9개  ·  오픈 퀘스천 12개",
            font_size=18, color=RGBColor(0xFE, 0xCA, 0xCA), align=PP_ALIGN.CENTER)
slide_num(s, 33)

# ════════════════════════════════════════════════════════
# SLIDE 34 — Pre-Mortem
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "Pre-Mortem")
title_text(s, "실패 시나리오 & 예방 전략", font_size=28)

cols = ["실패 시나리오", "확률", "예방 전략"]
col_w = [inch(2.8), inch(1.1), inch(8.4)]
table_header(s, inch(0.4), inch(1.82), cols, col_w)
pm_rows = [
    ("개인정보 사고", "중간", "카테고리별 분리 저장, AES-256, 접근 감사 로그"),
    ("온보딩 이탈", "높음 ⚠️", "3분 이내 첫 기록 경험, 소셜 로그인, 무료 티어"),
    ("AI 추천 품질 낮음", "중간", "룰 기반 폴백, 추천 근거 투명 공개, 피드백 루프"),
    ("기관 참여 저조", "높음 ⚠️", "파일럿 3개소 선 확보, 무료 구독 6개월"),
    ("당사자 직접 사용 낮음", "중간", "AAC 연동, 중증 포함 접근성 테스트 5회+"),
    ("AAC 연동 계약 실패", "낮음", "Open Symbols(오픈소스) 대안 폴백"),
    ("Flutter 전환 일정 지연", "중간", "기술 평가 4주 내 완료 후 확정 (OQ-07)"),
    ("사전 제승인 법적 공백", "중간", "법무 검토 완료 후 기능 출시 (OQ-08)"),
]
for i, row in enumerate(pm_rows):
    table_row(s, inch(0.4), inch(2.24) + i * inch(0.63), row, col_w, even=(i%2==1))
slide_num(s, 34)

# ════════════════════════════════════════════════════════
# SLIDE 35 — KPI + Open Questions
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "KPI (6개월 목표) + 미결 사항")
title_text(s, "성공 지표 & 12대 미결 사항", font_size=27)

kpis = [
    (PRIMARY, "1,000명", "WAU (주간 활성 사용자)"),
    (SECONDARY, "40%", "D30 리텐션"),
    (ACCENT, "-50%", "보호자 기록 입력 시간"),
    (PRIMARY, "70%", "복지 매칭 전환율"),
    (SECONDARY, "20%", "당사자 직접 사용률 ★"),
    (ACCENT, "500건", "활동지원사 행동로그/월 ★"),
]
for i, (col, num, label) in enumerate(kpis):
    row = i // 3
    ci = i % 3
    lx = inch(0.5) + ci * inch(4.1)
    ty = inch(1.78) + row * inch(1.2)
    shape = add_shape(s, lx, ty, inch(3.9), inch(1.05), fill_color=LIGHT)
    add_shape(s, lx, ty, inch(3.9), Pt(6), fill_color=col)
    add_textbox(s, lx + inch(0.15), ty + inch(0.1), inch(3.6), inch(0.5),
                num, font_size=28, bold=True, color=col, font_name="맑은 고딕")
    add_textbox(s, lx + inch(0.15), ty + inch(0.62), inch(3.6), inch(0.35),
                label, font_size=11, color=GRAY, font_name="맑은 고딕")

# OQ columns
oq_urgent = add_shape(s, inch(0.5), inch(4.25), inch(5.9), inch(2.85), fill_color=RGBColor(0xFF, 0xF5, 0xF5))
add_textbox(s, inch(0.65), inch(4.33), inch(5.6), inch(0.32),
            "🔴  긴급 미결 사항 (즉시 결정 필요)", font_size=12, bold=True, color=DANGER, font_name="맑은 고딕")
for j, line in enumerate(["OQ-01  의료정보 법적 동의 절차",
                           "OQ-07  Flutter vs React Native 기술 평가 (4주 내)",
                           "OQ-08  사전 제승인 법적 유효성"]):
    add_textbox(s, inch(0.65), inch(4.7) + j * inch(0.62), inch(5.6), inch(0.55),
                line, font_size=11, color=DARK, font_name="맑은 고딕")

oq_high = add_shape(s, inch(6.55), inch(4.25), inch(6.2), inch(2.85), fill_color=RGBColor(0xFF, 0xFB, 0xEB))
add_textbox(s, inch(6.7), inch(4.33), inch(5.9), inch(0.32),
            "🟡  높음 우선순위 미결 사항", font_size=12, bold=True, color=ACCENT, font_name="맑은 고딕")
for j, line in enumerate(["OQ-02  복지로 API 활용 범위",
                           "OQ-04  AI 추천 데이터 동의 절차",
                           "OQ-09  기관 UGC 승인 프로세스",
                           "OQ-10  AAC API 연동 계약"]):
    add_textbox(s, inch(6.7), inch(4.7) + j * inch(0.62), inch(5.9), inch(0.55),
                line, font_size=11, color=DARK, font_name="맑은 고딕")
slide_num(s, 35)

# ════════════════════════════════════════════════════════
# SLIDE 36 — Section 8 Divider
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, RGBColor(0x0F, 0x17, 0x2A))
add_textbox(s, inch(0.7), inch(1.2), inch(11.9), inch(1.5),
            "08", font_size=110, bold=True, color=RGBColor(0x08, 0x0F, 0x1A),
            align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(2.5), inch(11.9), inch(0.45),
            "STAKEHOLDERS & ROADMAP", font_size=14, bold=True,
            color=GRAY, align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.0), inch(11.9), inch(0.9),
            "스테이크홀더 맵 + 개발 로드맵", font_size=40, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
add_textbox(s, inch(0.7), inch(3.95), inch(11.9), inch(0.45),
            "이해관계자 7개 그룹  ·  4단계 개발 계획  ·  브레인스토밍 질문",
            font_size=18, color=GRAY, align=PP_ALIGN.CENTER)
slide_num(s, 36)

# ════════════════════════════════════════════════════════
# SLIDE 37 — Stakeholder + Roadmap
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, WHITE)
tag(s, "Stakeholder Map + Roadmap")
title_text(s, "이해관계자 맵 & 4단계 개발 로드맵", font_size=26)

cols = ["스테이크홀더", "관심사", "참여 방식"]
col_w = [inch(2.2), inch(3.0), inch(2.0)]
table_header(s, inch(0.4), inch(1.82), cols, col_w)
sh_rows = [
    ("보건복지부", "개인정보·복지 품질", "공공 API 연동"),
    ("교육부", "NEIS 연계, IEP 표준", "MOU (장기)"),
    ("특수학교·복지관", "행정 경감, IEP 품질", "파일럿 참여"),
    ("장애인부모회", "정보 공유, 권익 옹호", "자조모임 개설"),
    ("AAC 앱 개발사", "사용자 확대, API", "연동 계약"),
    ("활동지원 기관", "업무 효율화", "활동지원사 온보딩"),
    ("법무 자문사", "리스크 최소화", "의료정보·제승인 검토"),
]
for i, row in enumerate(sh_rows):
    table_row(s, inch(0.4), inch(2.24) + i * inch(0.63), row, col_w, even=(i%2==1))

# Roadmap
add_textbox(s, inch(8.0), inch(1.75), inch(5.1), inch(0.35),
            "4단계 개발 로드맵", font_size=14, bold=True, color=DARK, font_name="맑은 고딕")
roadmap = [
    (PRIMARY, "Phase 1 — 8주", "인증 + 기본 라이프로그 + 의료 템플릿"),
    (SECONDARY, "Phase 2 — 8주", "IEP/ITP + ABC 행동 로그 + Simple UI"),
    (ACCENT, "Phase 3 — 8주", "AI 매칭 + 커뮤니티 허브 + AAC 연동"),
    (PURPLE, "Phase 4 — 4주", "접근성 감사 + 베타 테스트 + 배포"),
]
for i, (col, ph, desc) in enumerate(roadmap):
    ty = inch(2.2) + i * inch(1.15)
    shape = add_shape(s, inch(8.0), ty, inch(5.1), inch(1.0), fill_color=LIGHT)
    add_shape(s, inch(8.0), ty, Pt(8), inch(1.0), fill_color=col)
    add_textbox(s, inch(8.2), ty + inch(0.08), inch(4.8), inch(0.32),
                ph, font_size=12, bold=True, color=col, font_name="맑은 고딕")
    add_textbox(s, inch(8.2), ty + inch(0.44), inch(4.8), inch(0.45),
                desc, font_size=11, color=DARK, font_name="맑은 고딕")
slide_num(s, 37)

# ════════════════════════════════════════════════════════
# SLIDE 38 — Brainstorming Questions
# ════════════════════════════════════════════════════════
s = new_slide()
bg(s, DARK)
tag(s, "PM팀 브레인스토밍", color=ACCENT)
title_text(s, "오늘 우리가 결정해야 할 질문들", color=WHITE, font_size=26)

bq = [
    ("🔴", "Flutter vs React Native (OQ-07)",
     "4주 내 기술 평가 완료 필요. 평가 기준과 담당자를 지금 결정해야 한다. AAC SDK 지원 여부가 핵심 변수."),
    ("🔴", "사전 제승인 법적 근거 (OQ-08)",
     "보호자 사망 시 데이터 상속의 법적 유효성. 법무팀 착수 시점과 범위를 확정해야 한다."),
    ("🟡", "AAC API 계약 전략 (OQ-10)",
     "Snap Core First / Grid3 계약 협의 시작 vs Open Symbols만으로 MVP 출시? 트레이드오프는?"),
    ("🟡", "Simple UI — 별도 앱 vs 모드 전환? (OQ-05)",
     "경도·중증 당사자를 위한 UI를 별도 앱으로 분리할지, 모드 전환으로 할지. UX 테스트 설계 방안?"),
    ("🟡", "Freemium 50건 만료 방식 (OQ-11)",
     "누적 50건 초과 시 기존 기록 잠금? 추가 입력 차단? 사용자 경험 및 전환율 영향 분석 필요."),
    ("🟢", "파일럿 기관 선정 기준",
     "3~5개 특수학교/복지관 — 어떤 기준으로 선정할 것인가? 수도권 집중 vs 지방 포함? 규모 기준?"),
]
for i, (flag, q, body) in enumerate(bq):
    row = i // 2
    ci = i % 2
    lx = inch(0.4) + ci * inch(6.4)
    ty = inch(1.75) + row * inch(1.65)
    shape = add_shape(s, lx, ty, inch(6.2), inch(1.55),
                      fill_color=RGBColor(0x2D, 0x3F, 0x5A))
    add_shape(s, lx, ty, Pt(6), inch(1.55), fill_color=ACCENT if flag=="🔴" else
              (ACCENT if flag=="🟡" else SECONDARY))
    add_textbox(s, lx + inch(0.18), ty + inch(0.1), inch(5.9), inch(0.35),
                flag + "  " + q, font_size=12, bold=True, color=ACCENT, font_name="맑은 고딕")
    add_textbox(s, lx + inch(0.18), ty + inch(0.5), inch(5.9), inch(0.95),
                body, font_size=11, color=WHITE, font_name="맑은 고딕")

add_textbox(s, inch(0.4), inch(6.95), inch(12.5), inch(0.3),
            "Cairn PRD v2.0  ·  전문가 PM팀 리뷰 완료 2026-05-07  ·  다음 단계: OQ-07(Flutter 평가) + OQ-08(법무 검토) 선행",
            font_size=10, color=GRAY, align=PP_ALIGN.CENTER, font_name="맑은 고딕")
slide_num(s, 38)

# ════════════════════════════════════════════════════════
# 저장
# ════════════════════════════════════════════════════════
out_path = r"E:\Dev-Git\Cairn\docs\presentation\cairn-prd-brainstorming.pptx"
prs.save(out_path)
print("PPT saved: " + out_path)
print("Total slides: " + str(len(prs.slides)))
