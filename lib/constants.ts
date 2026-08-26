import type { Counselor, TarotResultCard } from "@/types/game";

export const SECRET_CODE = "HELP";

export const HINT_CODE = "HINT";

export const SUPPORT_PHONE = "01000003614";

export const VALID_EMAIL = "bbd@fortuneteller.test";

export const LOCKED_MAIL_PASSWORD = "6551";

export const KNOW_ME_PHRASE = "나를 모르느냐";

export const SURVEY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeTyjgwwd-hwW4h5h2fjebqDwuxDnk4UjDDG3nbxzyr_3GpBw/viewform?usp=header";

export const MAX_CARD_SELECTION = 4;

export const TOTAL_TAROT_CARDS = 20;

export const FIXED_RESULT_CARDS: TarotResultCard[] = [
  { name: "hanged-man", label: "Hanged man", imageSrc: "/images/tarot/hanged-man.svg" },
  { name: "empress", label: "Empress", imageSrc: "/images/tarot/empress.svg" },
  { name: "lovers", label: "Lovers", imageSrc: "/images/tarot/lovers.svg" },
  { name: "world", label: "World", imageSrc: "/images/tarot/world.svg", reversed: true },
];

export const COUNSELORS: Counselor[] = [
  {
    id: "choi-seoyeon",
    name: "최서연",
    gender: "여성",
    age: 37,
    email: "jgh@fortuneteller.test",
    imageSrc: "/images/counselors/choi-seoyeon.svg",
  },
  {
    id: "kang-minji",
    name: "강민지",
    gender: "여성",
    age: 52,
    email: "aei@fortuneteller.test",
    imageSrc: "/images/counselors/kang-minji.svg",
  },
  {
    id: "park-junho",
    name: "박준호",
    gender: "남성",
    age: 36,
    email: "fin@fortuneteller.test",
    imageSrc: "/images/counselors/park-junho.svg",
    hasBlinkInteraction: true,
  },
  {
    id: "lim-sujin",
    name: "임수진",
    gender: "여성",
    age: 24,
    email: "hgi@fortuneteller.test",
    imageSrc: "/images/counselors/lim-sujin.svg",
  },
  {
    id: "han-jiwoo",
    name: "한지우",
    gender: "여성",
    age: 29,
    email: "nih@fortuneteller.test",
    imageSrc: "/images/counselors/han-jiwoo.svg",
  },
];

export const NAMNARIN_COUNSELOR: Counselor = {
  id: "nam-narin",
  name: "남나린",
  gender: "여성",
  age: 23,
  email: "-",
  imageSrc: "/images/counselors/nam-narin.svg",
  isNewEmployee: true,
};

export const PARK_JUNHO_IMAGE_PATTERN = [
  "3eyes",
  "6eyes",
  "1eye",
  "4eyes",
  "blackout",
  "reset",
] as const;

export type ParkJunhoImageState = (typeof PARK_JUNHO_IMAGE_PATTERN)[number];

export const PARK_JUNHO_IMAGES: Record<Exclude<ParkJunhoImageState, "blackout" | "reset">, string> = {
  "3eyes": "/images/counselors/park-junho-3eyes.svg",
  "6eyes": "/images/counselors/park-junho-6eyes.svg",
  "1eye": "/images/counselors/park-junho-1eye.svg",
  "4eyes": "/images/counselors/park-junho-4eyes.svg",
};

export type AdColor = "red" | "orange" | "green" | "blue" | "purple" | "pink";

export type AdItem = { id: string; label: string; color: AdColor };

export type AdLogMeta = {
  ad_id: string;
  ad_category: string;
  ad_position: string;
};

export const AD_LOG_METADATA: Record<string, AdLogMeta> = {
  ad_01: { ad_id: "ad_01", ad_category: "chat", ad_position: "right" },
  ad_02: { ad_id: "ad_02", ad_category: "chat", ad_position: "right" },
  ad_03: { ad_id: "ad_03", ad_category: "chat", ad_position: "bottom" },
  ad_04: { ad_id: "ad_04", ad_category: "counselor", ad_position: "top" },
  ad_05: { ad_id: "ad_05", ad_category: "counselor", ad_position: "bottom" },
  ad_06: { ad_id: "ad_06", ad_category: "counselor", ad_position: "bottom" },
  ad_07: { ad_id: "ad_07", ad_category: "mailbox", ad_position: "bottom" },
  ad_08: { ad_id: "ad_08", ad_category: "mailbox", ad_position: "bottom" },
  ad_09: { ad_id: "ad_09", ad_category: "mail1", ad_position: "bottom" },
  ad_10: { ad_id: "ad_10", ad_category: "mail2", ad_position: "bottom" },
};

export const CHAT_ADS = {
  bottom: { id: "ad_03", label: "오늘만 특가! 전 품목 반값 세일", color: "blue" as const },
  sidebar: [
    { id: "ad_01", label: "살 빼는 비법 공개", color: "red" as const },
    { id: "ad_02", label: "클릭 한 번, 행운의 기회", color: "purple" as const },
  ],
} as const;

export const COUNSELOR_ADS = {
  top: { id: "ad_04", label: "전국민 필수템 — 역대급 세일 진행중", color: "orange" as const },
  bottom: [
    { id: "ad_05", label: "무료배송 + 사은품 증정", color: "green" as const },
    { id: "ad_06", label: "선착순 100명 한정 특가", color: "pink" as const },
  ],
} as const;

export const MAIL_ADS = {
  inbox: [
    { id: "ad_07", label: "다이어트 3일 만에 -5kg?", color: "green" as const },
    { id: "ad_08", label: "부업으로 월 500만원 가능?", color: "orange" as const },
  ],
  mail1: { id: "ad_09", label: "당신도 할 수 있다! 재테크의 기회", color: "purple" as const },
  mail2: { id: "ad_10", label: "지금 가입하면 포인트 2배 적립", color: "blue" as const },
} as const;

export function normalizeCode(input: string): string {
  return input.trim().toUpperCase();
}

export function isValidSupportPhone(input: string): boolean {
  const normalized = input.trim().replace(/[-\s]/g, "");
  return normalized === SUPPORT_PHONE;
}
