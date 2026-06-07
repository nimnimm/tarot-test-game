"use client";

import { updateAdStats } from "@/lib/storage";
import Popup from "@/components/common/Popup";
import { useState } from "react";

type AdBannerProps = {
  adId: string;
  label: string;
  variant: "sidebar" | "bottom";
};

export default function AdBanner({ adId, label, variant }: AdBannerProps) {
  const [showPopup, setShowPopup] = useState(false);

  const handleClick = () => {
    updateAdStats(adId);
    setShowPopup(true);
  };

  if (variant === "sidebar") {
    return (
      <>
        <button
          type="button"
          onClick={handleClick}
          className="flex w-full shrink-0 flex-row items-center justify-center gap-2 border-2 border-dashed border-red-600 bg-yellow-100 p-2 text-center hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-red-400 lg:w-28 lg:flex-col"
          aria-label={`광고: ${label}`}
        >
          <span className="text-2xl font-bold text-red-600">AD</span>
          <span className="mt-1 text-xs font-bold text-red-800">{label}</span>
          <span className="mt-2 animate-pulse text-[10px] text-red-600">클릭!</span>
        </button>
        {showPopup && (
          <Popup
            message="문제풀이와 관련 없는 데이터 수집을 위한 광고 이미지입니다."
            onClose={() => setShowPopup(false)}
          />
        )}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="flex h-16 w-full items-center justify-center border-2 border-dashed border-blue-600 bg-gradient-to-r from-cyan-100 to-blue-100 hover:from-cyan-200 hover:to-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
        aria-label={`광고: ${label}`}
      >
        <span className="mr-2 text-xl font-bold text-blue-700">★ AD ★</span>
        <span className="text-sm font-bold text-blue-900">{label} — 지금 바로 확인하세요!</span>
      </button>
      {showPopup && (
        <Popup
          message="문제풀이와 관련 없는 데이터 수집을 위한 광고 이미지입니다."
          onClose={() => setShowPopup(false)}
        />
      )}
    </>
  );
}
