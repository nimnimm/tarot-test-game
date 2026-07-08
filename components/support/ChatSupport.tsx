"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatMessage, ChatState, StoredChatMessage } from "@/types/game";
import { isValidSupportPhone } from "@/lib/constants";
import { getChatSession, saveChatSession, setHasPassedSupportFlow } from "@/lib/storage";
import Button from "@/components/common/Button";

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

function renderMessageContent(msg: ChatMessage) {
  if (msg.special === "hidden_error") {
    return <HiddenErrorMessage />;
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

export default function ChatSupport() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [chatState, setChatState] = useState<ChatState>("initial");
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatStateRef = useRef<ChatState>("initial");
  const welcomeStartedRef = useRef(false);

  const persistSession = useCallback((nextMessages: ChatMessage[], nextChatState: ChatState) => {
    saveChatSession({
      messages: toStoredMessages(nextMessages),
      chatState: nextChatState,
      initialized: true,
    });
  }, []);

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
      items: Array<string | { special: "hidden_error" }>,
      onComplete?: (finalMessages: ChatMessage[]) => void
    ) => {
      setIsProcessing(true);

      for (const item of items) {
        await new Promise((r) => setTimeout(r, randomDelay()));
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
                special: "hidden_error",
              };

        await new Promise<void>((resolve) => {
          setMessages((prev) => {
            const next = [...prev, newMsg];
            persistSession(next, chatStateRef.current);
            resolve();
            return next;
          });
        });
      }

      setIsProcessing(false);
      setMessages((prev) => {
        onComplete?.(prev);
        return prev;
      });
    },
    [persistSession]
  );

  useEffect(() => {
    const session = getChatSession();
    if (session?.initialized && session.messages.length > 0) {
      setMessages(fromStoredMessages(session.messages));
      setChatState(session.chatState);
      welcomeStartedRef.current = true;
      return;
    }

    if (welcomeStartedRef.current) return;
    welcomeStartedRef.current = true;

    addMessagesSequentially(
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
    setMessages((prev) => {
      const next: ChatMessage[] = [
        ...prev,
        {
          id: `${Date.now()}-${Math.random()}`,
          text: "존재하지 않는 명령어입니다.",
          sender: "system",
        },
      ];
      persistSession(next, chatStateRef.current);
      return next;
    });
  }, [persistSession]);

  const handleSubmit = async () => {
    const trimmed = input.trim();
    if (!trimmed || isProcessing || chatStateRef.current === "initial") return;

    const userMessage: ChatMessage = {
      id: `${Date.now()}-user`,
      text: trimmed,
      sender: "user",
    };

    setMessages((prev) => {
      const next = [...prev, userMessage];
      persistSession(next, chatStateRef.current);
      return next;
    });
    setInput("");

    const currentState = chatStateRef.current;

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
          (finalMessages) => {
            const nextState: ChatState = "accepted";
            setHasPassedSupportFlow(true);
            setChatState(nextState);
            persistSession(finalMessages, nextState);
            window.dispatchEvent(new Event("supportFlowPassed"));
          }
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
