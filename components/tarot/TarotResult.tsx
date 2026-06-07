"use client";

import { useState } from "react";
import { FIXED_RESULT_CARDS } from "@/lib/constants";
import TarotCardImage from "./TarotCardImage";

export default function TarotResult() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const cardWidth = 144;
  const overlap = 88;

  return (
    <div className="relative mx-auto flex h-64 w-full max-w-3xl items-center justify-center px-4 sm:h-72">
      {FIXED_RESULT_CARDS.map((card, index) => {
        const isHovered = hoveredIndex === index;
        const baseLeft = index * (cardWidth - overlap);
        let offsetX = 0;

        if (hoveredIndex !== null) {
          if (index < hoveredIndex) offsetX = -20;
          if (index > hoveredIndex) offsetX = 20;
        }

        return (
          <div
            key={card.name}
            className="absolute transition-all duration-300 ease-out"
            style={{
              left: `calc(50% - ${(FIXED_RESULT_CARDS.length * (cardWidth - overlap) - overlap) / 2}px + ${baseLeft + offsetX}px)`,
              zIndex: isHovered ? 50 : index + 1,
              transform: isHovered ? "translateY(-12px) scale(1.05)" : undefined,
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="card-flip relative h-44 w-28 overflow-hidden rounded-lg border-2 border-amber-500/70 shadow-xl shadow-purple-900/60 sm:h-52 sm:w-32 md:h-56 md:w-36">
              <TarotCardImage
                src={card.imageSrc}
                alt={card.label}
                reversed={card.reversed}
              />
            </div>
            <p className="mt-2 text-center text-xs text-purple-200/80 sm:text-sm">
              {card.label}
              {card.reversed ? " (역)" : ""}
            </p>
          </div>
        );
      })}
    </div>
  );
}
