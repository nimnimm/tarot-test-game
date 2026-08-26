"use client";

import { useEffect, useState } from "react";
import { LOCKED_MAIL_PASSWORD } from "@/lib/constants";
import { logClick, logStageComplete } from "@/lib/logEvent";
import { getHasUnlockedLockedMail, setHasUnlockedLockedMail } from "@/lib/storage";
import type { MailAdView } from "@/components/support/SupportLayout";
import Button from "@/components/common/Button";
import Popup from "@/components/common/Popup";

const MAIL_1 = {
  id: "mail-1",
  title: "신입사원 안내",
  body: `당사에 입사한 이상 모든 고객님께 진심을 다해 대응하도록 합니다.
장난으로 업무에 임하는 일이 없도록 최선을 다하세요.

도움이 필요할 정도로 어려운 업무는 없으니
망설임 없이 시작해봅시다!
쳐ㅁ부한 이미지를 확인하여 업무를 시작해주세요.`,
  locked: false,
};

const MAIL_2 = {
  id: "mail-2",
  title: "안전퇴사안내서",
  body: `회사인지 뭔지 아무튼 그 새끼들 감시가 너무 심해서 이런 식으로 안내할 수 밖에 없었어.
너도 여기가 좀 이상한 건 눈치챘지?
사람을 냅다 납치해서 갑자기 알지도 못하는 안내 상담을 하라니..
그래놓고 상담은 무슨 사람이랑 대화조차 못하게 하면서…
너처럼 몇 년에 한번씩 붙잡혀 오는 신입이 있을 때만 세상에 내가 혼자 남겨진 게 아니란 걸 느껴.

난 여기 붙잡혀온 시점에서 이미 늦었지만 넌 아직 밖이지?
지금이라도 퇴사 서류를 작성하면 넌 빠져나갈 수 있어. 산 사람은 살아야지..

자 이제부터가 중요해
어려운 건 하나도 없으니까 걱정마

넌 그냥 채팅창으로 다시 가서
"나를 모르느냐"
이 말만 반복하면 돼
상대방이 뭐라고 하든 널 돌려보내줄 때까지 반복해
행운을 빈다.`,
  locked: true,
};

type MailViewProps = {
  title: string;
  body: string;
  attachmentSrc?: string;
  attachmentAlt?: string;
  mailId?: string;
  onBack: () => void;
};

function MailView({ title, body, attachmentSrc, attachmentAlt, mailId, onBack }: MailViewProps) {
  const handleBack = () => {
    logClick("mail_back");
    onBack();
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleBack}
        className="mb-3 text-sm text-[#000080] underline focus:outline-none focus:ring-1 focus:ring-blue-600"
      >
        ← 목록으로
      </button>
      <h3 className="mb-3 border-b border-[#808080] pb-2 text-base font-bold text-[#000080]">
        {title}
      </h3>
      <div className="whitespace-pre-line text-sm leading-relaxed text-[#333]">{body}</div>
      {attachmentSrc && (
        <button
          type="button"
          onClick={() => logClick("mail1_image", { mail_id: mailId ?? "mail-1" })}
          className="mt-4 w-full cursor-pointer border border-[#808080] bg-white p-2 text-left focus:outline-none focus:ring-2 focus:ring-blue-600"
          aria-label="메일 첨부 이미지"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={attachmentSrc}
            alt={attachmentAlt ?? "첨부 이미지"}
            className="mx-auto h-auto w-full max-w-2xl pointer-events-none"
          />
        </button>
      )}
    </div>
  );
}

type PasswordModalProps = {
  onClose: () => void;
  onSuccess: () => void;
};

function PasswordModal({ onClose, onSuccess }: PasswordModalProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    logClick("locked_mail_submit");
    if (password.trim() === LOCKED_MAIL_PASSWORD) {
      setHasUnlockedLockedMail(true);
      logStageComplete("locked_mail");
      onSuccess();
      return;
    }
    setError("비밀번호가 일치하지 않습니다.");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm border-2 border-[#808080] bg-[#c0c0c0] p-4 shadow-lg">
        <h4 className="mb-3 text-sm font-bold text-[#000080]">잠금 메일 비밀번호</h4>
        <input
          type="password"
          inputMode="numeric"
          maxLength={4}
          value={password}
          onChange={(e) => setPassword(e.target.value.replace(/\D/g, "").slice(0, 4))}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="4자리 비밀번호"
          aria-label="잠금 메일 비밀번호"
          className="mb-3 w-full border border-[#808080] bg-white px-2 py-1 text-sm text-black focus:outline-none focus:ring-1 focus:ring-blue-600"
        />
        <div className="flex justify-end gap-2">
          <Button variant="retro" onClick={() => {
            logClick("locked_mail_cancel");
            onClose();
          }}>
            취소
          </Button>
          <Button variant="retro" onClick={handleSubmit}>
            확인
          </Button>
        </div>
      </div>
      {error && <Popup message={error} onClose={() => setError(null)} />}
    </div>
  );
}

type MailboxInboxProps = {
  onMailViewChange?: (view: MailAdView) => void;
};

export default function MailboxInbox({ onMailViewChange }: MailboxInboxProps) {
  const [selectedMailId, setSelectedMailId] = useState<string | null>(null);
  const [unlocked, setUnlocked] = useState(() => getHasUnlockedLockedMail());
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  useEffect(() => {
    if (!onMailViewChange) return;
    if (selectedMailId === MAIL_1.id) {
      onMailViewChange("mail1");
      return;
    }
    if (selectedMailId === MAIL_2.id && unlocked) {
      onMailViewChange("mail2");
      return;
    }
    onMailViewChange("inbox");
  }, [selectedMailId, unlocked, onMailViewChange]);

  const handleMailClick = (mailId: string) => {
    if (mailId === MAIL_2.id && !unlocked) {
      logClick("mail_open", { mail_id: "mail_2_locked" });
      setShowPasswordModal(true);
      return;
    }
    logClick("mail_open", { mail_id: mailId });
    setSelectedMailId(mailId);
  };

  const handleUnlockSuccess = () => {
    setUnlocked(true);
    setShowPasswordModal(false);
    setSelectedMailId(MAIL_2.id);
  };

  if (selectedMailId === MAIL_1.id) {
    return (
      <MailView
        title={MAIL_1.title}
        body={MAIL_1.body}
        mailId={MAIL_1.id}
        attachmentSrc="/images/mail/handover-document.png"
        attachmentAlt="업무 인수·인계서 첨부 이미지"
        onBack={() => setSelectedMailId(null)}
      />
    );
  }

  if (selectedMailId === MAIL_2.id && unlocked) {
    return (
      <MailView
        title={MAIL_2.title}
        body={MAIL_2.body}
        onBack={() => setSelectedMailId(null)}
      />
    );
  }

  return (
    <>
      <div className="mb-2 border-b border-[#808080] pb-1 text-sm font-bold text-[#000080]">
        ▶ 메일함
      </div>
      <ul className="space-y-2">
        <li>
          <button
            type="button"
            onClick={() => handleMailClick(MAIL_1.id)}
            className="w-full border border-[#808080] bg-white px-3 py-2 text-left text-sm hover:bg-[#f0f0f0] focus:outline-none focus:ring-1 focus:ring-blue-600"
          >
            <span className="font-bold text-[#000080]">{MAIL_1.title}</span>
          </button>
        </li>
        <li>
          <button
            type="button"
            onClick={() => handleMailClick(MAIL_2.id)}
            className="flex w-full items-center gap-2 border border-[#808080] bg-white px-3 py-2 text-left text-sm hover:bg-[#f0f0f0] focus:outline-none focus:ring-1 focus:ring-blue-600"
          >
            <span aria-hidden="true">🔒</span>
            <span className="font-bold text-[#666]">
              {unlocked ? MAIL_2.title : "잠금 메일"}
            </span>
          </button>
        </li>
      </ul>
      {showPasswordModal && (
        <PasswordModal
          onClose={() => setShowPasswordModal(false)}
          onSuccess={handleUnlockSuccess}
        />
      )}
    </>
  );
}
