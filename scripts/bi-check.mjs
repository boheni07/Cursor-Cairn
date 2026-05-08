#!/usr/bin/env node
// BI 체크리스트 자동 검증 스크립트 (Plan SC: SC-05)
// 사용법: node scripts/bi-check.mjs

import { readFileSync, readdirSync, statSync } from "fs";
import { join, extname } from "path";

const RED = "\x1b[31m";
const GREEN = "\x1b[32m";
const YELLOW = "\x1b[33m";
const RESET = "\x1b[0m";

// BI 위반 패턴 정의
const VIOLATIONS = [
  {
    name: "Lantern Amber 본문(p/span/li) 사용 금지",
    // <p>, <span>, <li> 태그에 text-lantern-amber 직접 적용만 금지
    // 허용: CTA 버튼, 아이콘(svg), hover/focus/group-hover 상태, border/bg/ring
    pattern: /<(?:p|span|li)\b[^>]*\btext-lantern-amber(?!.*(?:hover:|focus:|group-hover:))/,
    severity: "error",
  },
  {
    name: "Bold(700) 폰트 사용 금지",
    pattern: /\bfont-bold\b|fontWeight.*['"]\s*700\s*['"]|fontWeight:\s*700/,
    severity: "error",
  },
  {
    name: "그림자 사용 금지 (shadow-sm 이상)",
    // shadow-sm, shadow-md, shadow-lg 등 실제 그림자 효과만 금지
    // shadow-none은 허용
    pattern: /\bshadow-(?:sm|md|lg|xl|2xl|inner)\b/,
    severity: "warning",
  },
  {
    name: "그라디언트 사용 금지",
    pattern: /\bbg-gradient\b|linear-gradient|radial-gradient/,
    severity: "error",
  },
];

// 검사 대상 파일 수집
function collectFiles(dir, exts = [".tsx", ".ts", ".css"]) {
  const results = [];
  const skip = ["node_modules", ".next", ".git", "scripts"];

  for (const entry of readdirSync(dir)) {
    if (skip.includes(entry)) continue;
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...collectFiles(fullPath, exts));
    } else if (exts.includes(extname(entry))) {
      results.push(fullPath);
    }
  }
  return results;
}

const root = process.cwd();
const files = collectFiles(root);

let errors = 0;
let warnings = 0;

console.log("\n🔍 Cairn BI 체크리스트 검증\n" + "─".repeat(50));

for (const file of files) {
  const content = readFileSync(file, "utf-8");
  const lines = content.split("\n");
  const relPath = file.replace(root + "\\", "").replace(root + "/", "");

  for (const rule of VIOLATIONS) {
    lines.forEach((line, i) => {
      // 주석 라인 제외
      if (line.trim().startsWith("//") || line.trim().startsWith("*")) return;

      if (rule.pattern.test(line)) {
        const icon = rule.severity === "error" ? "✗" : "⚠";
        const color = rule.severity === "error" ? RED : YELLOW;
        console.log(
          `${color}${icon} [${rule.severity.toUpperCase()}]${RESET} ${rule.name}`
        );
        console.log(`  ${relPath}:${i + 1}`);
        console.log(`  ${line.trim()}\n`);
        if (rule.severity === "error") errors++;
        else warnings++;
      }
    });
  }
}

console.log("─".repeat(50));

if (errors === 0 && warnings === 0) {
  console.log(`${GREEN}✓ BI 체크리스트 통과 — 위반 없음${RESET}\n`);
} else {
  if (errors > 0)
    console.log(`${RED}✗ 오류 ${errors}건 — 배포 전 수정 필요${RESET}`);
  if (warnings > 0)
    console.log(`${YELLOW}⚠ 경고 ${warnings}건 — 검토 필요${RESET}`);
  console.log();
}

process.exit(errors > 0 ? 1 : 0);
