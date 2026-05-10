import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function AuthAiConsentPage() {
  return (
    <IaPrototypeFrame title="AI 학습 동의" backHref="/ia/auth/role" kicker="Auth · IA §7.1">
      <div className="max-w-xl space-y-6 text-body text-stone-gray leading-relaxed">
        <p>
          서비스 이용약관과 <strong className="font-medium text-ink">별도</strong>로, 맞춤 추천을 위한 학습 데이터 활용에
          동의하는지 선택합니다.
        </p>
        <div className="rounded-xl border border-stone-30 bg-misty-cream p-5 space-y-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" className="mt-1 h-4 w-4 rounded border-stone-30" disabled />
            <span>AI 맞춤 복지 추천을 위해 익명화된 사용 패턴을 활용합니다.</span>
          </label>
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" className="mt-1 h-4 w-4 rounded border-stone-30" disabled />
            <span>민감 의료 문장은 수집하지 않습니다. (정책 문구 자리)</span>
          </label>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="rounded-lg bg-lantern-amber px-6 py-3 text-body font-medium text-ink opacity-60"
            disabled
          >
            동의하고 계속
          </button>
          <button type="button" className="rounded-lg border border-stone-30 px-6 py-3 text-body font-medium text-ink" disabled>
            나중에
          </button>
        </div>
      </div>
    </IaPrototypeFrame>
  );
}
