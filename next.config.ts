import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 외부 이미지 도메인 의존 0건 — Hero 이미지를 인라인 SVG로 교체했고, 실사진은
  // /public/images/landing/ 경로의 정적 자산으로 도입할 예정.
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
