"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatMessage, ChatMessageSpecial, ChatState, StoredChatMessage } from "@/types/game";
import { KNOW_ME_PHRASE, SURVEY_URL, isValidSupportPhone } from "@/lib/constants";
import {
  logClick,
  logGameComplete,
  logKnowMeInput,
  logStageComplete,
  logSurveyClick,
} from "@/lib/logEvent";
import {
  getChatSession,
  getHasOpenedMailbox,
  getHasShownMailboxChatFlow,
  getHasUnlockedLockedMail,
  incrementKnowMeCount,
  saveChatSession,
  setHasPassedSupportFlow,
  setHasShownMailboxChatFlow,
} from "@/lib/storage";
import Button from "@/components/common/Button";

const MAILBOX_CHAT_MESSAGES = [
  "ㄷ 드디어 사람이다. ㄱ그쪽은 진짜 사람 맞죠??",
  "ㄴ나만 여기에 혼자 있는 줄 알고 ㄷ두려웠는데",
  "ㄱ 거기 있으면 대답 좀 해봐요 ㄱ 계속 가만있지 말고 제발",
  "ㄷ 대답 좀 ㅁ뭐라고 말 좀 해봐요",
];

const KNOW_ME_RESPONSES: Record<number, string[]> = {
  1: ["남나린 신입사원 업무로 복귀하세요"],
  2: ["해당 행위는 업무고과에 반영되며, 불리하게 적용될 수 있음을 알려드립니다."],
  3: ["뭐야 자꾸? 너 남나린 아니야? 기껏 취업도 시켜줬더니 뭐가 불만인데"],
  4: ["에이씨 설마 또 채용 담당자가 실수했나??? 요즘 이런 실수가 왜 이렇게 많아 안 그래도 사람 부족해 죽겠구만"],
  5: [
    "귀하는 퇴사 처리 되었습니다.",
    "플레이 해주셔서 감사합니다! 게임에 대한 간단한 설문이 준비되어있습니다. 설문 참여는 제작자에게 많은 도움이 됩니다.",
  ],
};

type SequentialItem = string | { special: ChatMessageSpecial };

function HiddenErrorMessage() {
  return (
    <span>
      상담
      <span className="hidden-drag-text">이</span>
      {" "}시스템에
      <span className="hidden-drag-text">상</span>
      {" "}오류
      <span className="hidden-drag-text">한</span>
      {" "}메시지가 발송되었습니다.
      <span className="hidden-drag-text">남</span>
      {" "}불편을
      <span className="hidden-drag-text">자</span>
      {" "}드려
      <span className="hidden-drag-text">?</span>
      {" "}죄송합니다.
    </span>
  );
}

function SurveyButton() {
  const handleSurveyClick = () => {
    logClick("survey_button");
    logSurveyClick();
  };

  return (
    <a
      href={SURVEY_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleSurveyClick}
      className="inline-block rounded border border-[#000080] bg-[#cce5ff] px-3 py-1 text-sm font-bold text-[#000080] no-underline hover:bg-[#b8daff] focus:outline-none focus:ring-2 focus:ring-blue-600"
    >
      설문 참여하기
    </a>
  );
}

function renderMessageContent(msg: ChatMessage) {
  if (msg.special === "hidden_error") {
    return <HiddenErrorMessage />;
  }
  if (msg.special === "survey_button") {
    return <SurveyButton />;
  }
  return msg.text;
}

function randomDelay(): number {
  return 800 + Math.random() * 700;
}

function toStoredMessages(messages: ChatMessage[]): StoredChatMessage[] {
  return messages.map((msg) => ({
    id: msg.id,
    text: typeof msg.text === "string" ? msg.text : "",
    sender: msg.sender,
    special: msg.special,
  }));
}

function fromStoredMessages(stored: StoredChatMessage[]): ChatMessage[] {
  return stored.map((msg) => ({
    id: msg.id,
    text: msg.text,
    sender: msg.sender,
    special: msg.special,
  }));
}

function dispatchSupportFlowPassed() {
  window.dispatchEvent(new Event("supportFlowPassed"));
}

export default function ChatSupport() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [chatState, setChatState] = useState<ChatState>("initial");
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatStateRef = useRef<ChatState>("initial");
  const messagesRef = useRef<ChatMessage[]>([]);
  const welcomeStartedRef = useRef(false);

  const persistSession = useCallback((nextMessages: ChatMessage[], nextChatState: ChatState) => {
    saveChatSession({
      messages: toStoredMessages(nextMessages),
      chatState: nextChatState,
      initialized: true,
    });
  }, []);

  const applyMessages = useCallback(
    (nextMessages: ChatMessage[], nextChatState?: ChatState) => {
      messagesRef.current = nextMessages;
      setMessages(nextMessages);
      persistSession(nextMessages, nextChatState ?? chatStateRef.current);
    },
    [persistSession]
  );

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    chatStateRef.current = chatState;
  }, [chatState]);

  const addMessagesSequentially = useCallback(
    async (
      items: SequentialItem[],
      onComplete?: (finalMessages: ChatMessage[]) => void,
      delayMs?: number
    ) => {
      setIsProcessing(true);

      let accumulated = [...messagesRef.current];

      for (const item of items) {
        await new Promise((r) => setTimeout(r, delayMs ?? randomDelay()));
        const newMsg: ChatMessage =
          typeof item === "string"
            ? {
                id: `${Date.now()}-${Math.random()}`,
                text: item,
                sender: "system",
              }
            : {
                id: `${Date.now()}-${Math.random()}`,
                text: "",
                sender: "system",
                special: item.special,
              };

        accumulated = [...accumulated, newMsg];
        applyMessages(accumulated);
      }

      setIsProcessing(false);
      onComplete?.(accumulated);
    },
    [applyMessages]
  );

  useEffect(() => {
    const session = getChatSession();
    if (session?.initialized && session.messages.length > 0) {
      const restored = fromStoredMessages(session.messages);
      messagesRef.current = restored;
      setMessages(restored);
      setChatState(session.chatState);
      welcomeStartedRef.current = true;
      return;
    }

    if (welcomeStartedRef.current) return;
    welcomeStartedRef.current = true;

    void addMessagesSequentially(
      [
        "항상 저희의 서비스를 이용해주셔서 감사합니다.",
        '"안녕"을 입력해 상담사와 1대1 대화를 시작하세요!',
      ],
      (finalMessages) => {
        const nextState: ChatState = "awaitingGreeting";
        setChatState(nextState);
        persistSession(finalMessages, nextState);
      }
    );
  }, [addMessagesSequentially, persistSession]);

  const addUnknownCommand = useCallback(() => {
    const next: ChatMessage[] = [
      ...messagesRef.current,
      {
        id: `${Date.now()}-${Math.random()}`,
        text: "존재하지 않는 명령어입니다.",
        sender: "system",
      },
    ];
    applyMessages(next);
  }, [applyMessages]);

  const handleAcceptanceComplete = useCallback(
    (finalMessages: ChatMessage[]) => {
      const nextState: ChatState = "accepted";
      setHasPassedSupportFlow(true);
      logStageComplete("support_phone");
      setChatState(nextState);
      persistSession(finalMessages, nextState);
      queueMicrotask(dispatchSupportFlowPassed);
    },
    [persistSession]
  );

  const handleSubmit = async () => {
    const trimmed = input.trim();
    if (!trimmed || isProcessing || chatStateRef.current === "initial") return;

    logClick("chat_submit");

    const userMessage: ChatMessage = {
      id: `${Date.now()}-user`,
      text: trimmed,
      sender: "user",
    };

    applyMessages([...messagesRef.current, userMessage]);
    setInput("");

    if (trimmed === KNOW_ME_PHRASE) {
      if (!getHasUnlockedLockedMail()) {
        await addMessagesSequentially(
          Array.from({ length: 10 }, () => "네가 그걸 어떻게 알아"),
          undefined,
          400
        );
        return;
      }

      const count = incrementKnowMeCount();
      logKnowMeInput(count);
      if (count > 5) {
        addUnknownCommand();
        return;
      }

      const responses = KNOW_ME_RESPONSES[count];
      const items: SequentialItem[] = [...responses];
      if (count === 5) {
        logGameComplete();
        items.push({ special: "survey_button" });
      }
      await addMessagesSequentially(items);
      return;
    }

    const currentState = chatStateRef.current;

    if (
      currentState === "accepted" &&
      getHasOpenedMailbox() &&
      !getHasShownMailboxChatFlow()
    ) {
      await addMessagesSequentially(MAILBOX_CHAT_MESSAGES, (finalMessages) => {
        setHasShownMailboxChatFlow(true);
        persistSession(finalMessages, currentState);
      });
      return;
    }

    if (
      currentState === "accepted" &&
      getHasOpenedMailbox() &&
      getHasShownMailboxChatFlow()
    ) {
      addUnknownCommand();
      return;
    }

    if (currentState === "awaitingGreeting") {
      if (trimmed === "안녕") {
        await addMessagesSequentially(
          ["저기요", "아무도 없어요????", "이거 보이는 사람??", "아무나 좀 도와주세요"],
          (finalMessages) => {
            const nextState: ChatState = "afterGreeting";
            setChatState(nextState);
            persistSession(finalMessages, nextState);
          }
        );
      } else {
        addUnknownCommand();
      }
      return;
    }

    if (currentState === "afterGreeting") {
      await addMessagesSequentially(
        [
          { special: "hidden_error" },
          "해당 메시지는 실제 상황과 상관 없는 메시지임을 다시 한번 알려드립니다.",
          "계속해서 상담을 진행하시려면 홈페이지 하단의 상담 번호를 입력해주세요.",
        ],
        (finalMessages) => {
          const nextState: ChatState = "awaitingPhoneNumber";
          setChatState(nextState);
          persistSession(finalMessages, nextState);
        }
      );
      return;
    }

    if (currentState === "awaitingPhoneNumber") {
      if (isValidSupportPhone(trimmed)) {
        await addMessagesSequentially(
          [
            "소중한 시간을 내어 본 사이트에 채용 지원해주셔서 감사드립니다.",
            "고객님의 현재 상황을 신중히 검토하여 최종합격 판단을 내렸습니다!",
            "고객님의 합격을 축하드리며, 원활한 업무를 위해 본인의 업무를 확인해주세요.",
            "관련 문서는 메일로 송부하였습니다.",
            "다시 한번 합격 축하드립니다!",
          ],
          handleAcceptanceComplete
        );
      } else {
        addUnknownCommand();
      }
      return;
    }

    if (currentState === "accepted") {
      addUnknownCommand();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="flex h-full min-h-[400px] flex-col">
      <div className="mb-2 border-b border-[#808080] pb-1 text-sm font-bold text-[#000080]">
        ▶ 실시간 1대1 상담
      </div>

      <div
        className="chat-scroll mb-3 flex-1 overflow-y-auto border border-[#808080] bg-white p-3"
        role="log"
        aria-live="polite"
        aria-label="상담 채팅"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`mb-2 text-sm ${
              msg.sender === "user"
                ? "ml-auto max-w-[80%] rounded bg-[#cce5ff] px-2 py-1 text-right text-[#003366]"
                : "max-w-[90%] rounded bg-[#f0f0f0] px-2 py-1 text-[#333]"
            }`}
          >
            {renderMessageContent(msg)}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isProcessing || chatState === "initial"}
          placeholder="메시지를 입력하세요..."
          aria-label="채팅 메시지 입력"
          className="flex-1 border border-[#808080] bg-white px-2 py-1 text-sm text-black focus:outline-none focus:ring-1 focus:ring-blue-600 disabled:bg-[#eee]"
        />
        <Button variant="retro" onClick={handleSubmit} disabled={isProcessing || chatState === "initial"}>
          확인
        </Button>
      </div>
    </div>
  );
}
