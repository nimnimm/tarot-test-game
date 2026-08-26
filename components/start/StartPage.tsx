"use client";

import { useRouter } from "next/navigation";
import { logClick, logStageComplete } from "@/lib/logEvent";

function DifficultyStars() {
  return (
    <span className="inline-flex items-center gap-0.5 text-lg tracking-tight" aria-label="난이도 3점">
      <span className="text-amber-400">★</span>
      <span className="text-amber-400">★</span>
      <span className="text-amber-400">★</span>
      <span className="text-zinc-600">★</span>
      <span className="text-zinc-600">★</span>
    </span>
  );
}

export default function StartPage() {
  const router = useRouter();

  const handleStart = () => {
    logClick("start_button");
    logStageComplete("start_page");
    router.push("/game");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07050c] text-zinc-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(80,30,60,0.25)_0%,_transparent_55%)]" />
      <div className="pointer-events-none absolute -left-24 top-32 h-64 w-64 rounded-full bg-red-950/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-24 h-72 w-72 rounded-full bg-purple-950/30 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, #fff 2px, #fff 3px)",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-5 py-10 sm:px-8 sm:py-14">
        <header className="mb-8 text-center sm:mb-10">
          <p className="mb-3 text-xs tracking-[0.35em] text-red-400/80 uppercase">Web Escape</p>
          <h1 className="text-2xl leading-snug font-light tracking-wide text-zinc-100 sm:text-3xl">
            당신의 운명을 확인하세요
          </h1>
          <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-transparent via-red-900/60 to-transparent" />
        </header>

        <section className="mb-6 space-y-4 text-sm leading-relaxed text-zinc-300/95 sm:mb-8 sm:text-base sm:leading-8">
          <p>당신은 취업 준비로 지친 하루를 보내고 있습니다.</p>
          <p>
            끝없이 고쳐 쓰는 자기소개서, 읽히지 않는 지원서, 답장이 오지 않는 연락들.
            <br className="hidden sm:inline" />
            오늘도 취업 사이트를 뒤지던 중, 우연히 한 타로 사이트의 광고를 발견합니다.
          </p>
          <p className="text-center text-red-200/90 italic">&lsquo;당신의 운명을 무료로 확인하세요!&rsquo;</p>
          <p>가벼운 마음으로 시작한 테스트.</p>
          <p className="text-zinc-200">하지만 어딘가 수상합니다.</p>
          <p className="border-l-2 border-red-900/50 pl-4 text-zinc-400">
            이 사이트는 정말 당신의 운명을 알려주는 곳일까요?
          </p>
        </section>

        <section className="mb-8 rounded-lg border border-zinc-800/80 bg-zinc-950/60 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-6">
          <h2 className="mb-4 text-xs font-semibold tracking-widest text-zinc-500 uppercase">게임 정보</h2>
          <dl className="space-y-3 text-sm sm:text-base">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/60 pb-3">
              <dt className="text-zinc-400">장르</dt>
              <dd className="font-medium text-zinc-200">웹 방탈출 게임</dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/60 pb-3">
              <dt className="text-zinc-400">난이도</dt>
              <dd>
                <DifficultyStars />
              </dd>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <dt className="text-zinc-400">예상 플레이 시간</dt>
              <dd className="font-medium text-zinc-200">10~20분</dd>
            </div>
          </dl>
        </section>

        <div className="mb-8 space-y-3 border-t border-zinc-800/60 pt-6 text-[11px] leading-relaxed text-zinc-500 sm:text-xs sm:leading-6">
          <p>본 사이트는 창작 게임이며, 실제 인물, 단체와는 아무런 관련이 없습니다.</p>
          <p>
            본 사이트는 게임 개선 및 플레이 경험 분석을 위해 익명 이용 로그를 수집합니다.
            수집 항목은 페이지 이동, 버튼 클릭, 광고 클릭, 단계 완료 여부 등이며,
            이름, 연락처, 채팅 내용 등 개인을 직접 식별할 수 있는 정보는 수집하지 않습니다.
          </p>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={handleStart}
            className="w-full max-w-xs rounded-md border border-red-900/60 bg-gradient-to-b from-red-950/80 to-red-950 px-8 py-3.5 text-base font-semibold tracking-wide text-red-100 shadow-[0_0_24px_rgba(127,29,29,0.35)] transition hover:border-red-700/70 hover:from-red-900/90 hover:to-red-950 hover:text-white focus:outline-none focus:ring-2 focus:ring-red-800/60 sm:w-auto sm:min-w-[200px]"
          >
            시작하기
          </button>
        </div>
      </div>
    </main>
  );
}
