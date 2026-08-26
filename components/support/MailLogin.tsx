"use client";

import { useState } from "react";
import { VALID_EMAIL } from "@/lib/constants";
import { logClick, logStageComplete } from "@/lib/logEvent";
import { setHasOpenedMailbox } from "@/lib/storage";
import Button from "@/components/common/Button";
import Popup from "@/components/common/Popup";

type MailLoginProps = {
  onLoginSuccess: () => void;
};

export default function MailLogin({ onLoginSuccess }: MailLoginProps) {
  const [email, setEmail] = useState("");
  const [popupMessage, setPopupMessage] = useState<string | null>(null);

  const handleSubmit = () => {
    logClick("mail_submit");
    const trimmed = email.trim().toLowerCase();
    if (trimmed === VALID_EMAIL) {
      setHasOpenedMailbox(true);
      logStageComplete("mail_login");
      onLoginSuccess();
      return;
    }
    setPopupMessage("존재하지 않는 회원정보입니다.");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <>
      <div className="mb-2 border-b border-[#808080] pb-1 text-sm font-bold text-[#000080]">
        ▶ 메일함 로그인
      </div>
      <div className="flex min-h-[360px] flex-col items-center justify-center">
        <h2 className="mb-4 text-center text-base font-bold text-[#000080]">
          이메일을 입력하여 로그인해주세요
        </h2>
        <div className="flex w-full max-w-md gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="email@example.com"
            aria-label="이메일 입력"
            className="flex-1 border border-[#808080] bg-white px-2 py-1 text-sm text-black focus:outline-none focus:ring-1 focus:ring-blue-600"
          />
          <Button variant="retro" onClick={handleSubmit}>
            확인
          </Button>
        </div>
      </div>
      {popupMessage && (
        <Popup message={popupMessage} onClose={() => setPopupMessage(null)} />
      )}
    </>
  );
}
