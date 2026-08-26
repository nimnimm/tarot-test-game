export type LogMetadata = Record<string, string | number | boolean | null | undefined>;

export type LogPayload = {
  timestamp: string;
  session_id: string;
  event_name: string;
  event_value: string;
  page: string;
  ad_id: string;
  ad_category: string;
  ad_position: string;
  metadata: string;
};

const SESSION_ID_KEY = "session_id";
const SESSION_START_RECORDED_KEY = "logSessionStartRecorded";
const COMPLETED_STAGES_KEY = "logCompletedStages";

function getSessionId(): string {
  let sessionId = localStorage.getItem(SESSION_ID_KEY);
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem(SESSION_ID_KEY, sessionId);
  }
  return sessionId;
}

function getCompletedStages(): Set<string> {
  const raw = localStorage.getItem(COMPLETED_STAGES_KEY);
  if (!raw) return new Set();

  try {
    const parsed = JSON.parse(raw) as string[];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function markStageComplete(stage: string): boolean {
  const completed = getCompletedStages();
  if (completed.has(stage)) return false;

  completed.add(stage);
  localStorage.setItem(COMPLETED_STAGES_KEY, JSON.stringify([...completed]));
  return true;
}

function shouldSkipEvent(eventName: string, eventValue?: string): boolean {
  if (eventName === "session_start") {
    if (localStorage.getItem(SESSION_START_RECORDED_KEY) === "true") return true;
    localStorage.setItem(SESSION_START_RECORDED_KEY, "true");
    return false;
  }

  if (eventName === "stage_complete" && eventValue) {
    return !markStageComplete(eventValue);
  }

  if (eventName === "game_complete") {
    return !markStageComplete("game_complete");
  }

  return false;
}

export function getLogPage(
  pathname?: string,
  searchParams?: URLSearchParams | string
): string {
  const path =
    pathname ?? (typeof window !== "undefined" ? window.location.pathname : "");

  if (path === "/support") {
    let tab: string | null = null;

    if (searchParams instanceof URLSearchParams) {
      tab = searchParams.get("tab");
    } else if (typeof searchParams === "string" && searchParams.length > 0) {
      const query = searchParams.startsWith("?") ? searchParams : `?${searchParams}`;
      tab = new URLSearchParams(query).get("tab");
    } else if (typeof window !== "undefined") {
      tab = new URLSearchParams(window.location.search).get("tab");
    }

    return tab === "counselors" ? "/support/counselors" : "/support/chat";
  }

  return path;
}

export function logEvent(
  eventName: string,
  eventValue?: string,
  metadata?: LogMetadata
): void {
  if (typeof window === "undefined") return;

  const webhookUrl = process.env.NEXT_PUBLIC_LOG_WEBHOOK_URL;
  if (!webhookUrl) return;

  if (shouldSkipEvent(eventName, eventValue)) return;

  const adId = metadata?.ad_id != null ? String(metadata.ad_id) : "";
  const adCategory = metadata?.ad_category != null ? String(metadata.ad_category) : "";
  const adPosition = metadata?.ad_position != null ? String(metadata.ad_position) : "";

  const payload: LogPayload = {
    timestamp: new Date().toISOString(),
    session_id: getSessionId(),
    event_name: eventName,
    event_value: eventValue ?? "",
    page: getLogPage(),
    ad_id: adId,
    ad_category: adCategory,
    ad_position: adPosition,
    metadata: metadata ? JSON.stringify(metadata) : "",
  };

  void (async () => {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.warn("[logEvent] Failed to send log:", error);
    }
  })();
}

export function logClick(eventValue: string, metadata?: LogMetadata): void {
  logEvent("click", eventValue, metadata);
}

export function logAdClick(adId: string, metadata: LogMetadata): void {
  logEvent("ad_click", adId, metadata);
}

export function logPageView(path?: string): void {
  logEvent("page_view", path ?? getLogPage());
}

export function logSessionStart(): void {
  logEvent("session_start", "home");
}

export function logStageComplete(stage: string): void {
  logEvent("stage_complete", stage);
}

export function logGameComplete(): void {
  logEvent("game_complete", "resignation_ending");
}

export function logSurveyClick(): void {
  logEvent("survey_click", "google_form");
}

export function logSecretCodeSubmit(result: "success_help" | "hint" | "wrong"): void {
  logEvent("secret_code_submit", result);
}

export function logKnowMeInput(count: number): void {
  logEvent("know_me_input", `count_${count}`);
}
