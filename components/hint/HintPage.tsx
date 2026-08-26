"use client";

import { useState } from "react";
import Link from "next/link";
import { logClick } from "@/lib/logEvent";

type HintSectionProps = {
  sectionId: string;
  title: string;
  hints: string[];
  answer: string;
  imageSrc?: string;
  imageLabel?: string;
  hintsAfterImage?: string[];
};

function HintSection({
  sectionId,
  title,
  hints,
  answer,
  imageSrc,
  imageLabel = "스도쿠 확인",
  hintsAfterImage,
}: HintSectionProps) {
  const [hintsOpen, setHintsOpen] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);
  const [answerOpen, setAnswerOpen] = useState(false);

  return (
    <section className="border border-purple-500/30 bg-[#1a1025]/80">
      <button
        type="button"
        onClick={() => {
          logClick("hint_section", { section_id: sectionId });
          setHintsOpen((prev) => !prev);
        }}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-purple-100 transition hover:bg-purple-900/30 focus:outline-none focus:ring-2 focus:ring-purple-400/50"
        aria-expanded={hintsOpen}
      >
        <span className="font-medium">{title}</span>
        <span className="text-purple-400" aria-hidden="true">
          {hintsOpen ? "▲" : "▼"}
        </span>
      </button>

      {hintsOpen && (
        <div className="space-y-2 border-t border-purple-500/20 px-4 py-3 text-sm text-purple-200/90">
          {hints.map((hint) => (
            <p key={hint}>- {hint}</p>
          ))}

          {imageSrc && (
            <>
              <button
                type="button"
                onClick={() => {
                  logClick("hint_image", { section_id: sectionId });
                  setImageOpen((prev) => !prev);
                }}
                className="mt-3 flex w-full items-center justify-between rounded-md border border-purple-500/30 bg-[#120820] px-3 py-2 text-left text-sm text-purple-200 transition hover:bg-purple-900/20 focus:outline-none focus:ring-2 focus:ring-purple-400/50"
                aria-expanded={imageOpen}
              >
                <span>{imageLabel}</span>
                <span className="text-purple-400" aria-hidden="true">
                  {imageOpen ? "▲" : "▼"}
                </span>
              </button>

              {imageOpen && (
                <div className="rounded-md border border-purple-500/20 bg-white p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageSrc}
                    alt="스도쿠 힌트 이미지"
                    className="mx-auto h-auto w-full max-w-lg"
                  />
                </div>
              )}
            </>
          )}

          {hintsAfterImage?.map((hint) => (
            <p key={hint}>- {hint}</p>
          ))}

          <button
            type="button"
            onClick={() => {
              logClick("hint_answer", { section_id: sectionId });
              setAnswerOpen((prev) => !prev);
            }}
            className="mt-3 flex w-full items-center justify-between rounded-md border border-purple-500/30 bg-[#120820] px-3 py-2 text-left text-sm text-purple-200 transition hover:bg-purple-900/20 focus:outline-none focus:ring-2 focus:ring-purple-400/50"
            aria-expanded={answerOpen}
          >
            <span>정답 확인</span>
            <span className="text-purple-400" aria-hidden="true">
              {answerOpen ? "▲" : "▼"}
            </span>
          </button>

          {answerOpen && (
            <p className="rounded-md bg-purple-950/50 px-3 py-2 font-mono text-purple-100">
              {answer}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

const HINT_SECTIONS: HintSectionProps[] = [
  {
    sectionId: "1",
    title: "1. 시크릿 코드 입력",
    hints: ["카드의 앞 글자를 확인해주세요."],
    answer: "HELP",
  },
  {
    sectionId: "2",
    title: "2. 안내 번호 입력",
    hints: [
      "이상한 띄어쓰기가 포함된 상담 채팅을 드래그해 비밀 메시지를 확인해주세요.",
      "상담사 리스트에서 남성 상담사를 조사해주세요.",
    ],
    answer: "010-0000-3614",
  },
  {
    sectionId: "3",
    title: "3. 메일 입력",
    hints: [
      "상담사 리스트에서 새로 추가된 인물을 확인해주세요.",
      "상담사들의 이름 초성과 메일 앞부분의 알파벳을 각각 확인해주세요.",
      "이름 초성의 한글 순서와 메일 앞부분 알파벳의 순서를 비교해주세요.",
    ],
    answer: "bbd@fortuneteller.test",
  },
  {
    sectionId: "4",
    title: "4. 잠금 메일 암호",
    hints: [
      "메일을 확인해 이미지 속 스도쿠를 풀어주세요.",
      "스도쿠는 각각의 가로줄과 세로줄, 박스안에 1~9의 숫자가 중복없이 하나씩 들어가는 숫자 퍼즐입니다.",
    ],
    imageSrc: "/images/hint/sudoku-answer.png",
    imageLabel: "스도쿠 확인",
    hintsAfterImage: [
      "채팅창으로 돌아가 아무 채팅이나 치면 메시지가 올라옵니다.",
      "메시지에 적힌 한글 초성의 형태를 스도쿠와 비교해 암호를 찾아주세요.",
    ],
    answer: "6551",
  },
];

export default function HintPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0a0612] via-[#120820] to-[#0a0612] px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-4 text-center text-2xl font-light text-purple-100">힌트</h1>
        <div className="mb-8 space-y-2 text-center text-sm text-purple-200/80">
          <p>이 페이지는 문제풀이를 위한 힌트를 제공하기 위한 페이지입니다.</p>
          <p>해당하는 문제를 클릭하시면 문제에 대한 힌트가 보입니다.</p>
          <p>스포일러를 피하고 싶으시면 뒤로가기를 눌러 게임을 계속 진행해주세요.</p>
        </div>

        <div className="space-y-3">
          {HINT_SECTIONS.map((section) => (
            <HintSection key={section.title} {...section} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/game"
            onClick={() => logClick("hint_back")}
            className="inline-block rounded-md border border-purple-500/40 px-6 py-2 text-purple-200 transition hover:bg-purple-900/30 focus:outline-none focus:ring-2 focus:ring-purple-400/50"
          >
            ← 뒤로가기
          </Link>
        </div>
      </div>
    </main>
  );
}
