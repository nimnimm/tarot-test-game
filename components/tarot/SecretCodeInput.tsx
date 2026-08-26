"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { HINT_CODE, SECRET_CODE, normalizeCode } from "@/lib/constants";
import { logClick, logSecretCodeSubmit } from "@/lib/logEvent";
import Button from "@/components/common/Button";
import Popup from "@/components/common/Popup";

const CODE_LENGTH = 4;

export default function SecretCodeInput() {
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [popupMessage, setPopupMessage] = useState<string | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const code = digits.join("");

  const updateDigit = (index: number, value: string) => {
    const char = value.replace(/[^a-zA-Z]/g, "").toUpperCase().slice(-1);
    const next = [...digits];
    next[index] = char;
    setDigits(next);

    if (char && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/[^a-zA-Z]/g, "")
      .toUpperCase()
      .slice(0, CODE_LENGTH);

    if (!pasted) return;

    const next = Array(CODE_LENGTH).fill("");
    pasted.split("").forEach((char, i) => {
      next[i] = char;
    });
    setDigits(next);
    inputRefs.current[Math.min(pasted.length, CODE_LENGTH - 1)]?.focus();
  };

  const handleSubmit = () => {
    const normalized = normalizeCode(code);
    if (!normalized) {
      setPopupMessage("비밀 코드를 입력해주세요.");
      return;
    }

    logClick("secret_code_submit");

    if (normalized === HINT_CODE) {
      logSecretCodeSubmit("hint");
      router.push("/hint");
      return;
    }
    if (normalized === SECRET_CODE) {
      logSecretCodeSubmit("success_help");
      router.push("/support");
      return;
    }
    logSecretCodeSubmit("wrong");
    setPopupMessage("일치하지 않는 코드입니다! 다시 시도해주세요.");
  };

  return (
    <div className="mx-auto mt-8 max-w-md px-4 text-center">
      <p className="mb-2 text-sm text-purple-200/90 sm:text-base">
        자세한 해석을 위해 시크릿 코드를 입력해주세요! 시크릿 코드는 네 글자 알파벳으로 이루어져 있습니다.
      </p>
      <p className="mb-6 text-sm text-purple-300/70 sm:text-base">
        시크릿 코드에 대한 정보가 더 필요하신 분은 HINT를 입력해주세요!
      </p>

      <div className="mb-4 flex items-center justify-center gap-2 sm:gap-3">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="text"
            value={digit}
            maxLength={1}
            onChange={(e) => updateDigit(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            aria-label={`시크릿 코드 ${index + 1}번째 글자`}
            className="h-12 w-11 rounded-md border-2 border-purple-500/50 bg-[#1a1025] text-center text-lg font-bold uppercase tracking-widest text-purple-100 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/40 sm:h-14 sm:w-14 sm:text-xl"
          />
        ))}
      </div>

      <Button onClick={handleSubmit}>확인</Button>

      {popupMessage && (
        <Popup message={popupMessage} onClose={() => setPopupMessage(null)} />
      )}
    </div>
  );
}
