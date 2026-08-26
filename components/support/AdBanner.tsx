"use client";

import { updateAdStats } from "@/lib/storage";
import { AD_LOG_METADATA, type AdColor } from "@/lib/constants";
import { logAdClick } from "@/lib/logEvent";
import Popup from "@/components/common/Popup";
import { useState } from "react";

type AdBannerProps = {
  adId: string;
  label: string;
  variant: "sidebar" | "bottom";
  color?: AdColor;
  className?: string;
};

const SIDEBAR_THEMES: Record<
  AdColor,
  { button: string; adText: string; labelText: string; ctaText: string }
> = {
  red: {
    button: "border-red-600 bg-yellow-100 hover:bg-yellow-200 focus:ring-red-400",
    adText: "text-red-600",
    labelText: "text-red-800",
    ctaText: "text-red-600",
  },
  orange: {
    button: "border-orange-600 bg-orange-100 hover:bg-orange-200 focus:ring-orange-400",
    adText: "text-orange-600",
    labelText: "text-orange-900",
    ctaText: "text-orange-600",
  },
  green: {
    button: "border-green-600 bg-lime-100 hover:bg-lime-200 focus:ring-green-400",
    adText: "text-green-700",
    labelText: "text-green-900",
    ctaText: "text-green-700",
  },
  blue: {
    button: "border-blue-600 bg-sky-100 hover:bg-sky-200 focus:ring-blue-400",
    adText: "text-blue-700",
    labelText: "text-blue-900",
    ctaText: "text-blue-700",
  },
  purple: {
    button: "border-purple-600 bg-violet-100 hover:bg-violet-200 focus:ring-purple-400",
    adText: "text-purple-700",
    labelText: "text-purple-900",
    ctaText: "text-purple-700",
  },
  pink: {
    button: "border-pink-600 bg-pink-100 hover:bg-pink-200 focus:ring-pink-400",
    adText: "text-pink-700",
    labelText: "text-pink-900",
    ctaText: "text-pink-700",
  },
};

const BOTTOM_THEMES: Record<AdColor, { button: string; adText: string; labelText: string }> = {
  red: {
    button:
      "border-red-600 bg-gradient-to-r from-red-100 to-orange-100 hover:from-red-200 hover:to-orange-200 focus:ring-red-400",
    adText: "text-red-700",
    labelText: "text-red-900",
  },
  orange: {
    button:
      "border-orange-600 bg-gradient-to-r from-amber-100 to-orange-100 hover:from-amber-200 hover:to-orange-200 focus:ring-orange-400",
    adText: "text-orange-700",
    labelText: "text-orange-900",
  },
  green: {
    button:
      "border-green-600 bg-gradient-to-r from-lime-100 to-green-100 hover:from-lime-200 hover:to-green-200 focus:ring-green-400",
    adText: "text-green-700",
    labelText: "text-green-900",
  },
  blue: {
    button:
      "border-blue-600 bg-gradient-to-r from-cyan-100 to-blue-100 hover:from-cyan-200 hover:to-blue-200 focus:ring-blue-400",
    adText: "text-blue-700",
    labelText: "text-blue-900",
  },
  purple: {
    button:
      "border-purple-600 bg-gradient-to-r from-violet-100 to-purple-100 hover:from-violet-200 hover:to-purple-200 focus:ring-purple-400",
    adText: "text-purple-700",
    labelText: "text-purple-900",
  },
  pink: {
    button:
      "border-pink-600 bg-gradient-to-r from-pink-100 to-rose-100 hover:from-pink-200 hover:to-rose-200 focus:ring-pink-400",
    adText: "text-pink-700",
    labelText: "text-pink-900",
  },
};

export default function AdBanner({
  adId,
  label,
  variant,
  color = "blue",
  className = "",
}: AdBannerProps) {
  const [showPopup, setShowPopup] = useState(false);

  const handleClick = () => {
    updateAdStats(adId);
    const adMeta = AD_LOG_METADATA[adId];
    if (adMeta) {
      logAdClick(adId, adMeta);
    }
    setShowPopup(true);
  };

  if (variant === "sidebar") {
    const theme = SIDEBAR_THEMES[color];
    return (
      <>
        <button
          type="button"
          onClick={handleClick}
          className={`flex w-full shrink-0 flex-row items-center justify-center gap-2 border-2 border-dashed p-2 text-center focus:outline-none focus:ring-2 lg:w-28 lg:flex-col ${theme.button} ${className}`}
          aria-label={`광고: ${label}`}
        >
          <span className={`text-2xl font-bold ${theme.adText}`}>AD</span>
          <span className={`mt-1 text-xs font-bold ${theme.labelText}`}>{label}</span>
          <span className={`mt-2 animate-pulse text-[10px] ${theme.ctaText}`}>지금 확인!</span>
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

  const theme = BOTTOM_THEMES[color];
  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`flex h-16 w-full items-center justify-center border-2 border-dashed focus:outline-none focus:ring-2 ${theme.button} ${className}`}
        aria-label={`광고: ${label}`}
      >
        <span className={`mr-2 text-xl font-bold ${theme.adText}`}>★ AD ★</span>
        <span className={`text-sm font-bold ${theme.labelText}`}>{label} — 지금 바로 확인하세요!</span>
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
