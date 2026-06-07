"use client";

import { useEffect, useRef } from "react";

type PopupProps = {
  message: string;
  onClose: () => void;
};

export default function Popup({ message, onClose }: PopupProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    buttonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-message"
    >
      <div className="w-full max-w-sm rounded-lg border border-purple-400/30 bg-[#1a1025] p-6 shadow-2xl shadow-purple-900/40">
        <p id="popup-message" className="mb-6 text-center text-lg text-purple-100">
          {message}
        </p>
        <div className="flex justify-center">
          <button
            ref={buttonRef}
            type="button"
            onClick={onClose}
            className="rounded-md bg-purple-600 px-6 py-2 text-white transition hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
