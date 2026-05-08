import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Cairn · 다음 사람을 위한 길잡이",
    template: "%s | Cairn",
  },
  description:
    "지적장애 가족의 생애주기를 함께 걷는 디지털 길잡이. 통합 기록, AI 복지 매칭, 커뮤니티, QR 응급카드.",
  metadataBase: new URL("https://cairn.kr"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${inter.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
