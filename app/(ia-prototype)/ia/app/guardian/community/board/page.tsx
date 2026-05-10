import IaPrototypeFrame from "@/components/ia-prototype/IaPrototypeFrame";

export default function GuardianCommunityBoardPage() {
  return (
    <IaPrototypeFrame title="정보 게시판" backHref="/ia/app/guardian/community" kicker="D2">
      <ul className="divide-y divide-stone-30 rounded-xl border border-stone-30 bg-misty-cream">
        {["급여 신청 서류 팁", "전환기 체크리스트"].map((t) => (
          <li key={t} className="px-4 py-3 text-body text-ink">
            {t}
          </li>
        ))}
      </ul>
    </IaPrototypeFrame>
  );
}
