import Link from "next/link";
import IaProtoCard from "@/components/ia-prototype/IaProtoCard";
import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export const metadata = {
  title: "IA 전체 메뉴 — Cairn",
  description: "platform-ia.md 기준 UI 프로토타입 허브",
};

export default function IaHubPage() {
  return (
    <IaPrototypeFrame title="플랫폼 IA — 전체 메뉴 허브" kicker="docs/00-pm/platform-ia.md">
      <p className="text-body text-stone-gray max-w-2xl mb-10 leading-relaxed">
        공개 사이트 → 인증 → 역할별 앱까지, 문서에 정의된 메뉴를 화면으로 탐색할 수 있습니다. 실제 데이터·API는 연결하지 않았습니다.
      </p>

      <section className="mb-12">
        <h2 className="text-h2 font-medium text-ink mb-4 flex items-center gap-2">
          <span className="h-px w-6 bg-lantern-amber" aria-hidden />
          1. 공개 사이트 (Public)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <IaProtoCard href="/" title="/ (홈 랜딩)" description="실제 구현된 공개 홈" tag="live" />
          <IaProtoCard href="/about" title="/about" description="브랜드 소개" tag="live" />
          <IaProtoCard href="/contact" title="/contact" description="문의 · 파일럿" tag="live" />
          <IaProtoCard href="/ia/how-it-works" title="/ia/how-it-works" description="이런 분께 도움돼요 (보호자·당사자·전문가·활동지원사)" />
          <IaProtoCard href="/ia/features" title="/ia/features" description="기능 소개 — Life-Log, 매칭, 커뮤니티, QR" />
          <IaProtoCard href="/#pricing" title="/#pricing (요금)" description="랜딩 내 섹션" tag="live" />
          <IaProtoCard href="/#partners" title="/#partners (파트너십)" description="랜딩 내 섹션" tag="live" />
          <IaProtoCard href="/ia/partners" title="/ia/partners" description="B2B/B2G 전용 IA 화면" />
          <IaProtoCard href="/ia/blog" title="/ia/blog" description="스토리 · 리서치 · 소식" />
          <IaProtoCard href="/ia/accessibility" title="/ia/accessibility" description="접근성 안내" />
          <IaProtoCard href="/privacy" title="/privacy" tag="live" />
          <IaProtoCard href="/terms" title="/terms" tag="live" />
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-h2 font-medium text-ink mb-4 flex items-center gap-2">
          <span className="h-px w-6 bg-lantern-amber" aria-hidden />
          2. 인증 (Auth)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <IaProtoCard href="/login" title="/login" description="Coming Soon 스텁" tag="live" />
          <IaProtoCard href="/signup" title="/signup" description="Coming Soon 스텁" tag="live" />
          <IaProtoCard href="/ia/auth/role" title="역할 선택" description="IA §0 — 소셜 로그인 후 역할" />
          <IaProtoCard href="/ia/auth/consent" title="AI 학습 동의" description="IA §7.1 단계 3" />
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-h2 font-medium text-ink mb-4 flex items-center gap-2">
          <span className="h-px w-6 bg-lantern-amber" aria-hidden />
          3. 앱 — 역할별 (IA §4)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <IaProtoCard
            href="/ia/app/guardian/home"
            title="보호자"
            description="하단 5탭: 홈 · 기록 · 복지 · 커뮤니티 · 설정"
          />
          <IaProtoCard
            href="/ia/app/person/today"
            title="당사자 (Simple UI)"
            description="하단 4탭: 오늘 · 기록 보기 · 프로그램 · 나"
          />
          <IaProtoCard href="/ia/app/person-aac" title="당사자 (AAC UI)" description="상징 보드 · Co-use (탭 없음)" />
          <IaProtoCard
            href="/ia/app/support/home"
            title="활동지원사"
            description="하단 3탭: 홈 · 기록하기 · 응급카드"
          />
          <IaProtoCard href="/ia/app/pro/social/cases" title="전문가 — 사회복지사" description="케이스 · IEP · 보호자 소통 · 보고서" />
          <IaProtoCard href="/ia/app/pro/special-ed/students" title="전문가 — 특수교사" description="담당 학생 · IEP 교육 목표" />
          <IaProtoCard href="/ia/app/pro/gen-ed/observation" title="전문가 — 일반교사" description="통합학급 관찰 일지" />
          <IaProtoCard href="/ia/app/institution/programs" title="기관 운영자" description="프로그램 · 이용자 · 라이선스 · 위수탁" />
          <IaProtoCard href="/ia/app/admin" title="플랫폼 관리자" description="승인 · 운영 (요약)" />
        </div>
      </section>

      <section>
        <h2 className="text-h2 font-medium text-ink mb-4 flex items-center gap-2">
          <span className="h-px w-6 bg-lantern-amber" aria-hidden />
          공통 UI (IA §7)
        </h2>
        <p className="text-body text-stone-gray max-w-2xl">
          오프라인 표시 · 알림 벨 · 동기화 시각 등은 각 앱 화면 상단에 플레이스홀더로 반영했습니다.
        </p>
      </section>
    </IaPrototypeFrame>
  );
}
