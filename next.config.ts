import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        // LQ-01 임시 placeholder — 실사진 촬영 후 local next/image로 교체
        // BI §9 규격: 손·발걸음 중심, 새벽 광원, 자연 속 길, 얼굴 없음
        // 브리프: docs/Cairn BI/hero-photo-brief.md
        protocol: "https",
        hostname: "picsum.photos",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
