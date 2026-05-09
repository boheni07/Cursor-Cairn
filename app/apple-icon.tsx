// Cairn BI System v1.0 — Apple Touch Icon (180×180)
// iOS 권장: rounded square 22% radius, ink bg + cream stones + amber lantern

import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          background: "#15191A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg viewBox="0 0 240 240" width={140} height={140}>
          <g fill="#EFE7D5">
            <path d="M 24 200 C 24 184, 64 168, 120 168 C 176 168, 216 184, 216 200 C 216 216, 176 226, 120 226 C 64 226, 24 216, 24 200 Z" />
            <path d="M 36 138 C 36 124, 70 112, 116 112 C 162 112, 196 124, 196 138 C 196 152, 162 162, 116 162 C 70 162, 36 152, 36 138 Z" />
            <path d="M 64 88 C 64 78, 90 70, 122 70 C 154 70, 178 78, 178 88 C 178 98, 154 106, 122 106 C 90 106, 64 98, 64 88 Z" />
          </g>
          <circle cx="120" cy="40" r="14" fill="#C4923D" />
        </svg>
      </div>
    ),
    size
  );
}
