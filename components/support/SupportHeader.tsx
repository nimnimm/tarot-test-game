"use client";

import { logClick } from "@/lib/logEvent";

export default function SupportHeader() {
  return (
    <header className="retro-header-bar px-4 py-2 text-center text-lg tracking-wider">
      <button
        type="button"
        onClick={() => logClick("support_logo")}
        className="w-full cursor-pointer border-0 bg-transparent text-inherit focus:outline-none focus:ring-2 focus:ring-blue-600"
        aria-label="고객센터"
      >
        고객센터
      </button>
    </header>
  );
}
