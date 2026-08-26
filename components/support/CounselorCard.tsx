"use client";

import { useState } from "react";
import type { Counselor } from "@/types/game";
import {
  PARK_JUNHO_IMAGE_PATTERN,
  PARK_JUNHO_IMAGES,
} from "@/lib/constants";
import { logClick } from "@/lib/logEvent";

type CounselorCardProps = {
  counselor: Counselor;
};

type ParkJunhoPhotoState = "default" | "blackout" | keyof typeof PARK_JUNHO_IMAGES;

export default function CounselorCard({ counselor }: CounselorCardProps) {
  const [clickCount, setClickCount] = useState(0);
  const [photoState, setPhotoState] = useState<ParkJunhoPhotoState>("default");

  const handlePhotoClick = () => {
    logClick("counselor_photo", { counselor_id: counselor.id });

    if (!counselor.hasBlinkInteraction) return;

    const patternIndex = clickCount % PARK_JUNHO_IMAGE_PATTERN.length;
    const action = PARK_JUNHO_IMAGE_PATTERN[patternIndex];

    if (action === "blackout") {
      setPhotoState("blackout");
    } else if (action === "reset") {
      setPhotoState("default");
    } else {
      setPhotoState(action);
    }

    setClickCount((c) => c + 1);
  };

  const imageSrc =
    photoState === "default"
      ? counselor.imageSrc
      : photoState === "blackout"
        ? null
        : PARK_JUNHO_IMAGES[photoState];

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
        {photoState === "blackout" ? (
          <div className="absolute inset-0 bg-black" />
        ) : imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={counselor.name}
            className="h-full w-full object-cover"
            draggable={false}
          />
        ) : null}
      </button>
      <div className="text-sm text-[#333]">
        {counselor.isNewEmployee && (
          <button
            type="button"
            onClick={() => logClick("new_employee_badge", { counselor_id: counselor.id })}
            className="mb-1 inline-block cursor-pointer rounded border border-[#000080] bg-[#e8e8ff] px-2 py-0.5 text-xs font-bold text-[#000080] focus:outline-none focus:ring-1 focus:ring-blue-600"
            aria-label="신입사원 뱃지"
          >
            신입사원
          </button>
        )}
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
