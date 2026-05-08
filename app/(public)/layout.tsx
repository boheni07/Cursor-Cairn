import type { Metadata } from "next";
import GlobalHeader from "@/components/landing/GlobalHeader";
import GlobalFooter from "@/components/landing/GlobalFooter";

// Design Ref: §1.2 라우트 그룹 전략 — 미들웨어 인증 제외 라우트
// Design Ref: §7 SEO & 메타데이터

export const metadata: Metadata = {
  title: {
    default: "Cairn · 다음 사람을 위한 길잡이",
    template: "%s | Cairn",
  },
  description:
    "지적장애 가족의 생애주기를 함께 걷는 디지털 길잡이. 통합 기록, AI 복지 매칭, 커뮤니티, QR 응급카드.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://cairn.kr",
    siteName: "Cairn",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Cairn — 다음 사람을 위한 길잡이",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.ico",
  },
};

// Plan SC: SC-01 SEO — Organization + WebSite 구조화 데이터
const JSON_LD_ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Cairn",
  url: "https://cairn.kr",
  logo: "https://cairn.kr/favicon.ico",
  description:
    "지적장애 가족의 생애주기를 함께 걷는 디지털 길잡이",
  contactPoint: {
    "@type": "ContactPoint",
    email: "contact@cairn.kr",
    contactType: "customer service",
    areaServed: "KR",
    availableLanguage: "Korean",
  },
};

const JSON_LD_WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Cairn",
  url: "https://cairn.kr",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://cairn.kr/search?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* JSON-LD 구조화 데이터 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_ORGANIZATION) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_WEBSITE) }}
      />

      {/* Plan SC: SC-02 WCAG AA — 건너뛰기 링크 */}
      <a href="#main-content" className="skip-link">
        본문으로 건너뛰기
      </a>

      <GlobalHeader />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <GlobalFooter />
    </>
  );
}
