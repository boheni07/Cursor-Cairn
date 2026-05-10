import type { Metadata } from "next";
import PrototypeBanner from "@/components/ui-prototype/PrototypeBanner";

export const metadata: Metadata = {
  title: "UI 프로토타입",
  robots: { index: false, follow: false },
};

export default function UiPrototypeGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-full flex flex-col bg-misty-cream text-ink">
      <PrototypeBanner />
      <div className="flex-1">{children}</div>
    </div>
  );
}
