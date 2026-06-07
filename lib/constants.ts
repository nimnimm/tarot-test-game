import type { AdClickStats, Counselor, TarotResultCard } from "@/types/game";

export const SECRET_CODE = "HELP";

export const SUPPORT_PHONE = "01000002614";

export const VALID_EMAIL = "bbd@nextbridge.test";

export const MAX_CARD_SELECTION = 4;

export const TOTAL_TAROT_CARDS = 12;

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
    email: "jgh@nextbridge.test",
    imageSrc: "/images/counselors/choi-seoyeon.svg",
  },
  {
    id: "kang-minji",
    name: "강민지",
    gender: "여성",
    age: 52,
    email: "aei@nextbridge.test",
    imageSrc: "/images/counselors/kang-minji.svg",
  },
  {
    id: "park-junho",
    name: "박준호",
    gender: "남성",
    age: 36,
    email: "fin@nextbridge.test",
    imageSrc: "/images/counselors/park-junho.svg",
    hasBlinkInteraction: true,
  },
  {
    id: "lim-sujin",
    name: "임수진",
    gender: "여성",
    age: 24,
    email: "hgi@nextbridge.test",
    imageSrc: "/images/counselors/lim-sujin.svg",
  },
  {
    id: "han-jiwoo",
    name: "한지우",
    gender: "여성",
    age: 29,
    email: "nih@nextbridge.test",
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
};

export const BLINK_PATTERN: (number | "blackout" | "reset")[] = [
  2, 6, 1, 4, "blackout", "reset",
];

export const AD_BANNERS = [
  { id: "ad_sidebar", label: "특가 세일", variant: "sidebar" as const },
  { id: "ad_bottom", label: "무료 체험", variant: "bottom" as const },
];

export function normalizeCode(input: string): string {
  return input.trim().toUpperCase();
}
