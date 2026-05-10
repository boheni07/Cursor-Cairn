import Link from "next/link";

export default function IaPrototypeRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink font-sans">
      <header className="sticky top-0 z-40 border-b border-stone-30 bg-misty-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/ia" className="text-body font-medium text-ink hover:text-stone-gray transition-colors duration-[240ms]">
              Cairn IA UI
            </Link>
            <span className="hidden rounded-full border border-stone-30 px-2 py-0.5 text-caption text-stone-gray sm:inline">
              prototype
            </span>
          </div>
          <Link
            href="/"
            className="text-caption text-stone-gray hover:text-ink transition-colors duration-[240ms]"
          >
            공개 랜딩으로
          </Link>
        </div>
      </header>
      <div className="flex-1">{children}</div>
    </div>
  );
}
