import IaAppTopBar from "@/components/ia-prototype/IaAppTopBar";
import IaTabBar from "@/components/ia-prototype/IaTabBar";

export default function PersonSimpleLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-0 flex-1 flex flex-col bg-cream">
      <IaAppTopBar roleLabel="당사자 (Simple UI)" />
      <div className="flex-1">{children}</div>
      <IaTabBar variant="person" />
    </div>
  );
}
