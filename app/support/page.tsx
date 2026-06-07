"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import SupportLayout from "@/components/support/SupportLayout";
import ChatSupport from "@/components/support/ChatSupport";
import CounselorList from "@/components/support/CounselorList";

function SupportContent() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") === "counselors" ? "counselors" : "chat";

  return (
    <SupportLayout activeTab={tab}>
      {tab === "counselors" ? <CounselorList /> : <ChatSupport />}
    </SupportLayout>
  );
}

export default function SupportPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#c0c0c0] text-[#333]">
          로딩 중...
        </div>
      }
    >
      <SupportContent />
    </Suspense>
  );
}
