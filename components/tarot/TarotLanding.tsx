"use client";

import { useCallback, useEffect, useState } from "react";
import { MAX_CARD_SELECTION } from "@/lib/constants";
import { logStageComplete } from "@/lib/logEvent";
import TarotCardRow from "./TarotCardRow";
import TarotResult from "./TarotResult";
import SecretCodeInput from "./SecretCodeInput";

export default function TarotLanding() {
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = useCallback((index: number) => {
    setSelectedCards((prev) => {
      if (prev.includes(index) || prev.length >= MAX_CARD_SELECTION) return prev;
      return [...prev, index];
    });
  }, []);

  useEffect(() => {
    if (selectedCards.length === MAX_CARD_SELECTION && !revealed) {
      logStageComplete("tarot");
      const timer = setTimeout(() => {
        setRevealed(true);
        setTimeout(() => setShowResult(true), 600);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [selectedCards, revealed]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0a0612] via-[#120820] to-[#0a0612]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(120,60,180,0.15)_0%,_transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/4 top-0 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center py-12">
        <h1 className="mb-8 px-6 text-center text-xl font-light tracking-wide text-purple-100 sm:text-2xl md:text-3xl">
          카드를 네장 선택해 당신의 운명을 확인해보세요
        </h1>

        {!showResult ? (
          <>
            <TarotCardRow
              selectedCards={selectedCards}
              onSelect={handleSelect}
              revealed={revealed}
              visibleIndices={revealed ? selectedCards : undefined}
            />
            {revealed && (
              <p className="mt-4 animate-pulse text-sm text-purple-300/70">
                운명을 읽는 중...
              </p>
            )}
          </>
        ) : (
          <>
            <TarotResult />
            <SecretCodeInput />
          </>
        )}
      </div>
    </main>
  );
}
