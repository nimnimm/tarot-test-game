"use client";

import { useEffect, useState } from "react";
import { COUNSELORS, NAMNARIN_COUNSELOR } from "@/lib/constants";
import { getHasPassedSupportFlow } from "@/lib/storage";
import CounselorCard from "./CounselorCard";

export default function CounselorList() {
  const [hasPassed, setHasPassed] = useState(false);

  useEffect(() => {
    const refresh = () => {
      queueMicrotask(() => {
        setHasPassed(getHasPassedSupportFlow());
      });
    };
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("supportFlowPassed", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("supportFlowPassed", refresh);
    };
  }, []);

  const counselors = hasPassed
    ? [...COUNSELORS, NAMNARIN_COUNSELOR]
    : COUNSELORS;

  return (
    <div>
      <div className="mb-2 border-b border-[#808080] pb-1 text-sm font-bold text-[#000080]">
        ▶ 상담사 리스트
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {counselors.map((counselor) => (
          <CounselorCard key={counselor.id} counselor={counselor} />
        ))}
      </div>
    </div>
  );
}
