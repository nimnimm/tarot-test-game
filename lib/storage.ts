import type { AdClickStats, StoredChatSession } from "@/types/game";

const HAS_PASSED_KEY = "hasPassedSupportFlow";
const AD_STATS_KEY = "adClickStats";
const CHAT_SESSION_KEY = "supportChatSession";
const HAS_OPENED_MAILBOX_KEY = "hasOpenedMailbox";
const HAS_UNLOCKED_LOCKED_MAIL_KEY = "hasUnlockedLockedMail";
const KNOW_ME_COUNT_KEY = "knowMeCount";
const HAS_SHOWN_MAILBOX_CHAT_FLOW_KEY = "hasShownMailboxChatFlow";

export function getHasPassedSupportFlow(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(HAS_PASSED_KEY) === "true";
}

export function setHasPassedSupportFlow(value: boolean): void {
  if (typeof window === "undefined") return;
  if (value) {
    localStorage.setItem(HAS_PASSED_KEY, "true");
  } else {
    localStorage.removeItem(HAS_PASSED_KEY);
  }
}

export function getAdClickStats(): AdClickStats {
  if (typeof window === "undefined") {
    return { clickedAdIds: [], totalClicks: 0, clickCountByAdId: {} };
  }
  const raw = localStorage.getItem(AD_STATS_KEY);
  if (!raw) {
    return { clickedAdIds: [], totalClicks: 0, clickCountByAdId: {} };
  }
  try {
    return JSON.parse(raw) as AdClickStats;
  } catch {
    return { clickedAdIds: [], totalClicks: 0, clickCountByAdId: {} };
  }
}

export function saveAdClickStats(stats: AdClickStats): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(AD_STATS_KEY, JSON.stringify(stats));
}

export function updateAdStats(adId: string): AdClickStats {
  const current = getAdClickStats();
  const clickCountByAdId = {
    ...current.clickCountByAdId,
    [adId]: (current.clickCountByAdId[adId] ?? 0) + 1,
  };
  const clickedAdIds = current.clickedAdIds.includes(adId)
    ? current.clickedAdIds
    : [...current.clickedAdIds, adId];

  const updated: AdClickStats = {
    clickedAdIds,
    totalClicks: current.totalClicks + 1,
    clickCountByAdId,
  };

  saveAdClickStats(updated);
  return updated;
}

export function getMostClickedAdId(stats: AdClickStats): string | null {
  let maxId: string | null = null;
  let maxCount = 0;
  for (const [id, count] of Object.entries(stats.clickCountByAdId)) {
    if (count > maxCount) {
      maxCount = count;
      maxId = id;
    }
  }
  return maxId;
}

export function getChatSession(): StoredChatSession | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(CHAT_SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredChatSession;
  } catch {
    return null;
  }
}

export function saveChatSession(session: StoredChatSession): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(CHAT_SESSION_KEY, JSON.stringify(session));
}

export function getHasOpenedMailbox(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(HAS_OPENED_MAILBOX_KEY) === "true";
}

export function setHasOpenedMailbox(value: boolean): void {
  if (typeof window === "undefined") return;
  if (value) {
    localStorage.setItem(HAS_OPENED_MAILBOX_KEY, "true");
  } else {
    localStorage.removeItem(HAS_OPENED_MAILBOX_KEY);
  }
}

export function getHasUnlockedLockedMail(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(HAS_UNLOCKED_LOCKED_MAIL_KEY) === "true";
}

export function setHasUnlockedLockedMail(value: boolean): void {
  if (typeof window === "undefined") return;
  if (value) {
    localStorage.setItem(HAS_UNLOCKED_LOCKED_MAIL_KEY, "true");
  } else {
    localStorage.removeItem(HAS_UNLOCKED_LOCKED_MAIL_KEY);
  }
}

export function getKnowMeCount(): number {
  if (typeof window === "undefined") return 0;
  const raw = localStorage.getItem(KNOW_ME_COUNT_KEY);
  if (!raw) return 0;
  const parsed = Number.parseInt(raw, 10);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function setKnowMeCount(count: number): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KNOW_ME_COUNT_KEY, String(count));
}

export function incrementKnowMeCount(): number {
  const next = getKnowMeCount() + 1;
  setKnowMeCount(next);
  return next;
}

export function getHasShownMailboxChatFlow(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(HAS_SHOWN_MAILBOX_CHAT_FLOW_KEY) === "true";
}

export function setHasShownMailboxChatFlow(value: boolean): void {
  if (typeof window === "undefined") return;
  if (value) {
    localStorage.setItem(HAS_SHOWN_MAILBOX_CHAT_FLOW_KEY, "true");
  } else {
    localStorage.removeItem(HAS_SHOWN_MAILBOX_CHAT_FLOW_KEY);
  }
}
