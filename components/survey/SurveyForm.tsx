"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/common/Button";
import Popup from "@/components/common/Popup";

const LIKERT_LABELS = ["1", "2", "3", "4", "5", "6", "7"];

const EXPLORATION_ITEMS = [
  {
    id: "explore_click",
    label: "게임을 진행하는 동안, 단서를 찾기 위해 화면 곳곳을 눌러보았다.",
    type: "likert" as const,
  },
  {
    id: "banner_recognized",
    label: "게임 중 만난 배너 영역을 광고라고 인식했다.",
    type: "yesno" as const,
  },
  {
    id: "clicked_despite_ad",
    label: "특정 영역이 광고처럼 보였음에도 눌러보게 되는 순간이 있었다.",
    type: "likert" as const,
  },
];

const BANNER_ITEMS = [
  { id: "distracting", label: "광고 배너가 주의를 산만하게 만들었다." },
  { id: "disturbing", label: "광고 배너가 방해가 되었다." },
  { id: "forced", label: "광고 배너가 강제로 노출된 것처럼 느껴졌다." },
  { id: "interfering", label: "광고 배너가 게임 진행에 끼어드는 것처럼 느껴졌다." },
  { id: "intrusive", label: "광고 배너가 침입적으로 느껴졌다." },
  { id: "invasive", label: "광고 배너가 내 플레이 경험을 침범하는 것처럼 느껴졌다." },
  { id: "obtrusive", label: "광고 배너가 거슬리게 두드러졌다." },
];

type LikertAnswers = Record<string, string>;
type YesNoAnswers = Record<string, string>;

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 border-b border-[#808080] pb-2 text-base font-bold text-[#000080]">
      {children}
    </h2>
  );
}

function LikertGroup({
  name,
  value,
  onChange,
}: {
  name: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <fieldset className="mt-2">
      <legend className="sr-only">{name}</legend>
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs text-[#666]">전혀 그렇지 않다</span>
        {LIKERT_LABELS.map((label) => (
          <label key={label} className="flex flex-col items-center gap-1 text-xs text-[#333]">
            <input
              type="radio"
              name={name}
              value={label}
              checked={value === label}
              onChange={(e) => onChange(e.target.value)}
              className="accent-[#000080]"
            />
            {label}
          </label>
        ))}
        <span className="ml-1 text-xs text-[#666]">매우 그렇다</span>
      </div>
    </fieldset>
  );
}

export default function SurveyForm() {
  const [consent, setConsent] = useState(false);
  const [ageGroup, setAgeGroup] = useState("");
  const [escapeExperience, setEscapeExperience] = useState("");
  const [likertAnswers, setLikertAnswers] = useState<LikertAnswers>({});
  const [yesNoAnswers, setYesNoAnswers] = useState<YesNoAnswers>({});
  const [bannerLikert, setBannerLikert] = useState<LikertAnswers>({});
  const [openResponse, setOpenResponse] = useState("");
  const [interviewChoice, setInterviewChoice] = useState("");
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [popupMessage, setPopupMessage] = useState<string | null>(null);

  const setLikert = (id: string, val: string, setter: typeof setLikertAnswers) => {
    setter((prev) => ({ ...prev, [id]: val }));
  };

  const validate = (): string | null => {
    if (!consent) return "연구 참여 동의에 체크해주세요.";
    if (!ageGroup) return "연령대를 선택해주세요.";
    if (!escapeExperience) return "방탈출 게임 이용 경험을 선택해주세요.";

    for (const item of EXPLORATION_ITEMS) {
      if (item.type === "likert" && !likertAnswers[item.id]) {
        return `"${item.label}" 항목에 응답해주세요.`;
      }
      if (item.type === "yesno" && !yesNoAnswers[item.id]) {
        return `"${item.label}" 항목에 응답해주세요.`;
      }
    }

    for (const item of BANNER_ITEMS) {
      if (!bannerLikert[item.id]) {
        return `"${item.label}" 항목에 응답해주세요.`;
      }
    }

    if (!interviewChoice) return "후속 인터뷰 참여 의향을 선택해주세요.";
    if (interviewChoice === "available" && !contact.trim()) {
      return "인터뷰 참여 가능 시 연락처를 입력해주세요.";
    }

    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      setPopupMessage(error);
      return;
    }

    const payload = {
      consent,
      ageGroup,
      escapeExperience,
      exploration: { ...likertAnswers, ...yesNoAnswers },
      bannerPerception: bannerLikert,
      openResponse: openResponse.trim(),
      interviewChoice,
      contact: interviewChoice === "available" ? contact.trim() : "",
      submittedAt: new Date().toISOString(),
    };

    localStorage.setItem("surveyResponse", JSON.stringify(payload));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#c0c0c0] px-4 py-10">
        <div className="retro-panel mx-auto max-w-2xl p-8 text-center">
          <h1 className="mb-4 text-xl font-bold text-[#000080]">설문 제출 완료</h1>
          <p className="mb-6 text-sm text-[#333]">
            소중한 의견을 남겨주셔서 감사합니다. 응답은 연구 목적으로만 활용됩니다.
          </p>
          <Link
            href="/"
            className="inline-block rounded border border-[#808080] bg-[#dfdfdf] px-6 py-2 text-sm text-[#333] no-underline hover:bg-[#eee]"
          >
            홈으로 돌아가기
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#c0c0c0] px-4 py-10">
      <form onSubmit={handleSubmit} className="retro-panel mx-auto max-w-2xl p-6 sm:p-8">
        <h1 className="mb-2 text-center text-xl font-bold text-[#000080]">설문조사</h1>
        <p className="mb-8 text-center text-sm text-[#555]">
          게임 내 배너 영역에 대한 이용자 반응 조사
        </p>

        {/* 0. 연구 참여 동의 */}
        <section className="mb-8">
          <SectionTitle>0. 연구 참여 동의</SectionTitle>
          <p className="mb-4 text-sm leading-relaxed text-[#333]">
            본 설문은 방금 진행하신 게임 내 배너 영역에 대한 이용자 반응을 알아보기 위한
            것입니다. 응답은 통계 처리 후 연구 목적으로만 사용되며, 개인 식별 정보는
            수집하지 않습니다.
          </p>
          <label className="flex items-start gap-2 text-sm text-[#333]">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 accent-[#000080]"
              required
            />
            <span>위 내용을 확인했으며 참여에 동의합니다. (필수)</span>
          </label>
        </section>

        {/* 1. 기본 정보 */}
        <section className="mb-8">
          <SectionTitle>1. 기본 정보</SectionTitle>

          <fieldset className="mb-5">
            <legend className="mb-2 text-sm font-medium text-[#333]">연령대</legend>
            <div className="flex flex-wrap gap-4 text-sm text-[#333]">
              {["10대", "20대", "30대", "40대 이상"].map((option) => (
                <label key={option} className="flex items-center gap-1.5">
                  <input
                    type="radio"
                    name="ageGroup"
                    value={option}
                    checked={ageGroup === option}
                    onChange={(e) => setAgeGroup(e.target.value)}
                    className="accent-[#000080]"
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-[#333]">
              방탈출 게임 이용 경험
            </legend>
            <div className="flex flex-wrap gap-4 text-sm text-[#333]">
              {["처음", "2~10회", "10회 이상"].map((option) => (
                <label key={option} className="flex items-center gap-1.5">
                  <input
                    type="radio"
                    name="escapeExperience"
                    value={option}
                    checked={escapeExperience === option}
                    onChange={(e) => setEscapeExperience(e.target.value)}
                    className="accent-[#000080]"
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        {/* 2. 탐색 경험 */}
        <section className="mb-8">
          <SectionTitle>2. 탐색 경험</SectionTitle>
          <div className="space-y-6">
            {EXPLORATION_ITEMS.map((item) => (
              <div key={item.id} className="rounded border border-[#808080] bg-white p-4">
                <p className="text-sm text-[#333]">{item.label}</p>
                {item.type === "likert" ? (
                  <LikertGroup
                    name={item.id}
                    value={likertAnswers[item.id] ?? ""}
                    onChange={(val) => setLikert(item.id, val, setLikertAnswers)}
                  />
                ) : (
                  <div className="mt-3 flex gap-4 text-sm text-[#333]">
                    {["예", "아니오"].map((option) => (
                      <label key={option} className="flex items-center gap-1.5">
                        <input
                          type="radio"
                          name={item.id}
                          value={option}
                          checked={yesNoAnswers[item.id] === option}
                          onChange={(e) =>
                            setYesNoAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          className="accent-[#000080]"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 3. 광고 배너 지각 */}
        <section className="mb-8">
          <SectionTitle>3. 광고 배너 지각</SectionTitle>
          <div className="space-y-6">
            {BANNER_ITEMS.map((item) => (
              <div key={item.id} className="rounded border border-[#808080] bg-white p-4">
                <p className="text-sm text-[#333]">{item.label}</p>
                <LikertGroup
                  name={item.id}
                  value={bannerLikert[item.id] ?? ""}
                  onChange={(val) => setLikert(item.id, val, setBannerLikert)}
                />
              </div>
            ))}
          </div>
        </section>

        {/* 4. 서술형 응답 */}
        <section className="mb-8">
          <SectionTitle>4. 서술형 응답 (선택)</SectionTitle>

          <label className="mb-6 block text-sm text-[#333]">
            <span className="mb-2 block">
              광고 배너 영역이라고 생각한 순간, 그럼에도 눌러본 이유(혹은 누르지 않은
              이유)가 있다면 적어주세요.
            </span>
            <textarea
              value={openResponse}
              onChange={(e) => setOpenResponse(e.target.value)}
              rows={4}
              className="w-full resize-y border border-[#808080] bg-white px-3 py-2 text-sm text-black focus:outline-none focus:ring-1 focus:ring-blue-600"
              placeholder="자유롭게 작성해주세요. (선택)"
            />
          </label>

          <fieldset>
            <legend className="mb-2 text-sm text-[#333]">
              간단한 후속 인터뷰(약 5분)에 참여할 의향이 있으신가요?
            </legend>
            <div className="space-y-3 text-sm text-[#333]">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="interview"
                  value="available"
                  checked={interviewChoice === "available"}
                  onChange={(e) => setInterviewChoice(e.target.value)}
                  className="accent-[#000080]"
                />
                참여 가능
              </label>
              {interviewChoice === "available" && (
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="가능한 경우 연락처를 적어주세요"
                  aria-label="인터뷰 연락처"
                  className="ml-6 w-full max-w-md border border-[#808080] bg-white px-3 py-2 text-sm text-black focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              )}
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="interview"
                  value="unavailable"
                  checked={interviewChoice === "unavailable"}
                  onChange={(e) => setInterviewChoice(e.target.value)}
                  className="accent-[#000080]"
                />
                어려움
              </label>
            </div>
          </fieldset>
        </section>

        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button variant="retro" type="submit">
            제출하기
          </Button>
          <Link
            href="/"
            className="text-sm text-[#000080] underline hover:text-[#0000ee]"
          >
            홈으로 돌아가기
          </Link>
        </div>
      </form>

      {popupMessage && (
        <Popup message={popupMessage} onClose={() => setPopupMessage(null)} />
      )}
    </main>
  );
}
