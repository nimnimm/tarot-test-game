"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SECRET_CODE, normalizeCode } from "@/lib/constants";
import Button from "@/components/common/Button";
import Popup from "@/components/common/Popup";

export default function SecretCodeInput() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [popupMessage, setPopupMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^a-zA-Z]/g, "").toUpperCase().slice(0, 4);
    setCode(value);
  };

  const handleSubmit = () => {
    const normalized = normalizeCode(code);
    if (!normalized) {
      setPopupMessage("비밀 코드를 입력해주세요.");
      return;
    }
    if (normalized === SECRET_CODE) {
      router.push("/support");
      return;
    }
    setPopupMessage("당신의 오늘 운세는 최상이네요!");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="mx-auto mt-8 max-w-md px-4 text-center">
      <p className="mb-4 text-sm text-purple-200/90 sm:text-base">
        자세한 해석을 확인하기 위해 비밀 코드를 대문자로 입력해주세요!
      </p>
      <div className="flex items-center justify-center gap-2">
        <input
          type="text"
          value={code}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="ENTER CODE"
          maxLength={4}
          aria-label="비밀 코드 입력"
          className="w-36 rounded-md border border-purple-500/40 bg-[#1a1025] px-4 py-2 text-center uppercase tracking-widest text-purple-100 placeholder:text-purple-400/50 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/40"
        />
        <Button onClick={handleSubmit}>확인</Button>
      </div>
      {popupMessage && (
        <Popup message={popupMessage} onClose={() => setPopupMessage(null)} />
      )}
    </div>
  );
}
