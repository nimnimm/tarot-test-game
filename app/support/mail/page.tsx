"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getHasOpenedMailbox, getHasPassedSupportFlow } from "@/lib/storage";
import SupportLayout, { type MailAdView } from "@/components/support/SupportLayout";
import MailLogin from "@/components/support/MailLogin";
import MailboxInbox from "@/components/support/MailboxInbox";
import Popup from "@/components/common/Popup";

export default function MailPage() {
  const router = useRouter();
  const [hasPassed, setHasPassed] = useState<boolean | null>(null);
  const [mailboxOpen, setMailboxOpen] = useState(false);
  const [showNoPermission, setShowNoPermission] = useState(false);
  const [mailView, setMailView] = useState<MailAdView>("inbox");

  useEffect(() => {
    const passed = getHasPassedSupportFlow();
    setHasPassed(passed);
    setMailboxOpen(getHasOpenedMailbox());
    if (!passed) {
      setShowNoPermission(true);
    }
  }, []);

  if (hasPassed === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#c0c0c0] text-[#333]">
        로딩 중...
      </div>
    );
  }

  return (
    <>
      <SupportLayout category="mail" mailView={mailView}>
        {hasPassed ? (
          mailboxOpen ? (
            <MailboxInbox onMailViewChange={setMailView} />
          ) : (
            <MailLogin onLoginSuccess={() => setMailboxOpen(true)} />
          )
        ) : (
          <div className="flex min-h-[400px] items-center justify-center text-[#666]">
            메일함 접근 권한이 없습니다.
          </div>
        )}
      </SupportLayout>
      {!hasPassed && showNoPermission && (
        <Popup
          message="관련 권한이 없습니다."
          onClose={() => {
            setShowNoPermission(false);
            router.push("/support");
          }}
        />
      )}
    </>
  );
}
