"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { getHasPassedSupportFlow } from "@/lib/storage";
import { logClick } from "@/lib/logEvent";
import Popup from "@/components/common/Popup";
import { useEffect, useState } from "react";

type CategoryBarProps = {
  activeTab: "chat" | "counselors" | "mail";
};

export default function CategoryBar({ activeTab }: CategoryBarProps) {
  const router = useRouter();
  const [showNoPermission, setShowNoPermission] = useState(false);
  const [hasPassed, setHasPassed] = useState(false);

  useEffect(() => {
    const refresh = () => {
      queueMicrotask(() => {
        setHasPassed(getHasPassedSupportFlow());
      });
    };

    refresh();
    window.addEventListener("supportFlowPassed", refresh);
    return () => window.removeEventListener("supportFlowPassed", refresh);
  }, []);

  const handleMailClick = () => {
    logClick("mailbox_icon");
    if (hasPassed) {
      router.push("/support/mail");
    } else {
      setShowNoPermission(true);
    }
  };

  return (
    <>
      <nav className="flex items-center justify-between border-b-2 border-[#808080] bg-[#dfdfdf] px-3 py-1">
        <div className="flex gap-1">
          <Link
            href="/support?tab=chat"
            onClick={() => logClick("chat_tab")}
            className={`px-3 py-1 text-sm no-underline ${
              activeTab === "chat"
                ? "border border-[#808080] border-b-white bg-white font-bold text-black"
                : "bg-[#c0c0c0] text-[#333] hover:bg-[#d0d0d0]"
            }`}
          >
            실시간 1대1 상담
          </Link>
          <Link
            href="/support?tab=counselors"
            onClick={() => logClick("counselor_tab")}
            className={`px-3 py-1 text-sm no-underline ${
              activeTab === "counselors"
                ? "border border-[#808080] border-b-white bg-white font-bold text-black"
                : "bg-[#c0c0c0] text-[#333] hover:bg-[#d0d0d0]"
            }`}
          >
            상담사 리스트
          </Link>
        </div>

        <button
          type="button"
          onClick={handleMailClick}
          className={`flex items-center gap-1 px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-600 ${
            activeTab === "mail"
              ? "border border-[#808080] border-b-white bg-white font-bold text-black"
              : "hover:bg-[#c0c0c0]"
          }`}
          aria-label="메일함"
        >
          <span className="text-xl" aria-hidden="true">
            ✉
          </span>
          <span className="text-xs text-[#333]">메일함</span>
        </button>
      </nav>
      {showNoPermission && (
        <Popup
          message="관련 권한이 없습니다."
          onClose={() => setShowNoPermission(false)}
        />
      )}
    </>
  );
}
