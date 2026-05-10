import PersonSimpleBottomNav from "@/components/ui-prototype/PersonSimpleBottomNav";

export default function PersonSimplePrototypeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-cream pb-24">
      <div className="flex-1">{children}</div>
      <PersonSimpleBottomNav />
    </div>
  );
}
