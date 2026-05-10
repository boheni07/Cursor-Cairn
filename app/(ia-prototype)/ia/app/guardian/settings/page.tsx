import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

const SECTIONS = [
  { title: "자녀 프로파일 관리", desc: "다자녀 v2는 미정 (IA-05)" },
  { title: "권한 위임 관리", desc: "E1 전문가 초대 · 카테고리별 공유 · 활동지원사 교체 동의 (ADD-13)" },
  { title: "보호자–당사자 알림 설정", desc: "E5 ADD-16" },
  { title: "사전 제승인 설정", desc: "E4 MOD-06 · 임시 제승인자" },
  { title: "복약 알림 수신자 설정", desc: "ADD-25" },
  { title: "QR 응급카드 관리", desc: "G1 토큰 만료 · 재발급" },
  { title: "계정 · 개인정보 동의", desc: "AI 학습 동의 별도 (MOD-09)" },
  { title: "구독 관리", desc: "Freemium → 유료 (IA §6)" },
] as const;

export default function GuardianSettingsPage() {
  return (
    <IaPrototypeFrame title="설정" backHref="/ia/app/guardian/home" kicker="IA §3.1">
      <div className="grid gap-3">
        {SECTIONS.map((s) => (
          <div key={s.title} className="rounded-xl border border-stone-30 bg-misty-cream p-4">
            <p className="text-body font-medium text-ink">{s.title}</p>
            <p className="text-caption text-stone-gray mt-1">{s.desc}</p>
            <div className="mt-3 h-8 w-24 rounded border border-dashed border-stone-30 bg-cream/50 text-caption flex items-center justify-center text-stone-gray">
              상세
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 text-caption text-stone-gray">
        각 항목은 추후 하위 라우트로 분리 가능합니다.
      </p>
    </IaPrototypeFrame>
  );
}
