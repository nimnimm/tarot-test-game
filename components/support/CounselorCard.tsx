"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import type { Counselor } from "@/types/game";
import { BLINK_PATTERN } from "@/lib/constants";

type CounselorCardProps = {
  counselor: Counselor;
};

export default function CounselorCard({ counselor }: CounselorCardProps) {
  const [clickCount, setClickCount] = useState(0);
  const [isBlackout, setIsBlackout] = useState(false);
  const [blinkCount, setBlinkCount] = useState(0);

  const runBlink = useCallback((times: number) => {
    const blinkDuration = 0.45;
    setBlinkCount(times);
    setTimeout(() => setBlinkCount(0), times * blinkDuration * 1000 * 2);
  }, []);

  const handlePhotoClick = () => {
    if (!counselor.hasBlinkInteraction) return;

    const patternIndex = clickCount % BLINK_PATTERN.length;
    const action = BLINK_PATTERN[patternIndex];

    if (action === "blackout") {
      setIsBlackout(true);
    } else if (action === "reset") {
      setIsBlackout(false);
    } else {
      runBlink(action);
    }

    setClickCount((c) => c + 1);
  };

  return (
    <div className="flex items-start gap-3 border border-[#808080] bg-white p-3">
      <button
        type="button"
        onClick={handlePhotoClick}
        className={`relative h-20 w-20 shrink-0 overflow-hidden border-2 border-[#808080] bg-[#eee] focus:outline-none focus:ring-2 focus:ring-blue-600 ${
          counselor.hasBlinkInteraction ? "cursor-pointer" : "cursor-default"
        }`}
        aria-label={`${counselor.name} 사진${counselor.hasBlinkInteraction ? " (클릭 가능)" : ""}`}
      >
        {isBlackout ? (
          <div className="absolute inset-0 bg-black transition-colors duration-300" />
        ) : (
          <>
            <Image
              src={counselor.imageSrc}
              alt={counselor.name}
              fill
              className="object-cover"
              sizes="80px"
            />
            {blinkCount > 0 && (
              <div
                className="absolute inset-0 bg-[#c8d8e8]"
                style={{
                  animation: `blink 0.45s ease-in-out 0s ${blinkCount}`,
                }}
              />
            )}
          </>
        )}
      </button>
      <div className="text-sm text-[#333]">
        <p className="font-bold text-[#000080]">{counselor.name}</p>
        <p>성별: {counselor.gender}</p>
        <p>나이: {counselor.age}세</p>
        <p>
          이메일:{" "}
          <span className="text-[#333]">{counselor.email}</span>
        </p>
      </div>
    </div>
  );
}
