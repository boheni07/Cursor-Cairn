export const SITE_URL = "https://cairn.kr";
export const SITE_NAME = "Cairn";
export const SITE_TITLE = "Cairn · 다음 사람을 위한 길잡이";
export const SITE_DESCRIPTION =
  "지적장애 가족의 생애주기를 함께 걷는 디지털 길잡이. 통합 기록, AI 복지 매칭, 커뮤니티, QR 응급카드.";
export const CONTACT_EMAIL = "contact@cairn.kr";
export const PRIVACY_EMAIL = "privacy@cairn.kr";
export const NEWSLETTER_FROM = "Cairn <newsletter@cairn.kr>";
export const CONTACT_FROM = "Cairn 문의 <contact@cairn.kr>";

/**
 * 사업자 정보 — 단일 출처 (footer + privacy/terms 헤더 공유).
 * 법인 등록 진행 중인 경우 status="pending"으로 두면 컴포넌트가
 * "법인 등록 진행 중 — 표기 예정" 안내 박스로 자동 대체합니다.
 *
 * 법인 등록 완료 후 status="registered"로 바꾸고 모든 필드 입력하세요.
 */
export const BUSINESS_INFO = {
  status: "pending" as "pending" | "registered",
  companyName: "케언 주식회사",
  representative: "",
  registrationNumber: "",
  address: "",
} as const;

export const BRAND_COLORS = {
  mistyCream: "#F5F2EB",
  stoneGray: "#5B6660",
  slateCharcoal: "#2C3330",
  lanternAmber: "#C4923D",
  stone30: "#C8CDC9",
} as const;
