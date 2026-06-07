"use client";

import { FIXED_RESULT_CARDS, MAX_CARD_SELECTION, TOTAL_TAROT_CARDS } from "@/lib/constants";
import TarotCard from "./TarotCard";

type TarotCardRowProps = {
  selectedCards: number[];
  onSelect: (index: number) => void;
  revealed: boolean;
  visibleIndices?: number[];
};

export default function TarotCardRow({
  selectedCards,
  onSelect,
  revealed,
  visibleIndices,
}: TarotCardRowProps) {
  const indices = visibleIndices ?? Array.from({ length: TOTAL_TAROT_CARDS }, (_, i) => i);

  return (
    <div className="flex items-center justify-center gap-0 overflow-x-auto px-4 py-8 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex items-center">
        {indices.map((index, i) => {
          const resultIndex = selectedCards.indexOf(index);
          const resultCard = resultIndex >= 0 ? FIXED_RESULT_CARDS[resultIndex] : undefined;

          return (
            <div
              key={index}
              className="relative"
              style={{ marginLeft: i === 0 ? 0 : "-2rem" }}
            >
              <TarotCard
                index={index}
                isSelected={selectedCards.includes(index)}
                isRevealed={revealed && resultCard !== undefined}
                frontSrc={resultCard?.imageSrc}
                reversed={resultCard?.reversed}
                label={resultCard?.label}
                onSelect={onSelect}
                disabled={
                  revealed ||
                  selectedCards.length >= MAX_CARD_SELECTION ||
                  selectedCards.includes(index)
                }
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
