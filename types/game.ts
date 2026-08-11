import type { ReactNode } from "react";

export type ChatState =
  | "initial"
  | "awaitingGreeting"
  | "afterGreeting"
  | "awaitingPhoneNumber"
  | "accepted";

export type ChatMessageSpecial = "hidden_error" | "survey_button";

export type AdClickStats = {
  clickedAdIds: string[];
  totalClicks: number;
  clickCountByAdId: Record<string, number>;
};

export type Counselor = {
  id: string;
  name: string;
  gender: string;
  age: number;
  email: string;
  imageSrc: string;
  hasBlinkInteraction?: boolean;
  isNewEmployee?: boolean;
};

export type TarotResultCard = {
  name: string;
  label: string;
  imageSrc: string;
  reversed?: boolean;
};

export type GameState = {
  selectedCards: number[];
  tarotRevealed: boolean;
  secretCodeInput: string;
  hasEnteredSupport: boolean;
  chatState: ChatState;
  hasPassedSupportFlow: boolean;
  counselorTab: "chat" | "counselors";
  parkJunhoClickCount: number;
  adClickStats: AdClickStats;
};

export type ChatMessage = {
  id: string;
  text: ReactNode;
  sender: "system" | "user";
  special?: ChatMessageSpecial;
};

export type StoredChatMessage = {
  id: string;
  text: string;
  sender: "system" | "user";
  special?: ChatMessageSpecial;
};

export type StoredChatSession = {
  messages: StoredChatMessage[];
  chatState: ChatState;
  initialized: boolean;
};
