import GuardianBottomNav from "@/components/ui-prototype/GuardianBottomNav";

export default function GuardianPrototypeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-misty-cream pb-24">
      <div className="flex-1">{children}</div>
      <GuardianBottomNav />
    </div>
  );
}
