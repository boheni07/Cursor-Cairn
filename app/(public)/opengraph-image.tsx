// Design Ref: §7 SEO — OG 이미지 1200×630 (BI §15)
// Next.js App Router: opengraph-image.tsx → /opengraph-image.png 자동 생성

import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Cairn · 다음 사람을 위한 길잡이";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          backgroundColor: "#F5F2EB", // Misty Cream
          padding: "80px 96px",
        }}
      >
        {/* 로고 wordmark */}
        <p
          style={{
            fontSize: 32,
            fontWeight: 500,
            color: "#5B6660", // Stone Gray
            letterSpacing: "-0.04em",
            marginBottom: 32,
          }}
        >
          cairn
        </p>

        {/* 메인 헤드라인 */}
        <h1
          style={{
            fontSize: 64,
            fontWeight: 500,
            color: "#2C3330", // Slate Charcoal
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            maxWidth: 780,
            marginBottom: 24,
          }}
        >
          한 사람이 남긴 돌이,
          {"\n"}다음 사람의 길이 됩니다.
        </h1>

        {/* 서브 카피 */}
        <p
          style={{
            fontSize: 24,
            fontWeight: 400,
            color: "#5B6660", // Stone Gray
            lineHeight: 1.6,
            maxWidth: 640,
            marginBottom: 48,
          }}
        >
          지적장애 가족의 생애주기를 함께 걷는 디지털 길잡이
        </p>

        {/* 태그라인 — Lantern Amber 강조 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 4,
              height: 28,
              backgroundColor: "#C4923D", // Lantern Amber
              borderRadius: 2,
            }}
          />
          <p
            style={{
              fontSize: 18,
              fontWeight: 500,
              color: "#5B6660",
              letterSpacing: "0.04em",
            }}
          >
            Marking the path forward.
          </p>
        </div>

        {/* URL */}
        <p
          style={{
            position: "absolute",
            bottom: 48,
            right: 96,
            fontSize: 16,
            color: "#C8CDC9", // Stone 30
          }}
        >
          cairn.kr
        </p>
      </div>
    ),
    { ...size }
  );
}
