"use client";

import { useEffect, useState } from "react";
import { FIXED_RESULT_CARDS } from "@/lib/constants";
import { logClick } from "@/lib/logEvent";
import TarotCardImage from "./TarotCardImage";

function getCardLayout(width: number) {
  const cardWidth = width >= 768 ? 144 : width >= 640 ? 128 : 112;
  const overlap = Math.round(cardWidth * 0.5);
  const stackWidth = (FIXED_RESULT_CARDS.length - 1) * (cardWidth - overlap) + cardWidth;
  return { cardWidth, overlap, stackWidth };
}

export default function TarotResult() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [layout, setLayout] = useState(() =>
    typeof window !== "undefined" ? getCardLayout(window.innerWidth) : getCardLayout(1024)
  );

  useEffect(() => {
    const updateLayout = () => setLayout(getCardLayout(window.innerWidth));
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const { cardWidth, overlap, stackWidth } = layout;

  return (
    <div className="flex w-full justify-center px-4">
      <div className="relative h-64 sm:h-72" style={{ width: stackWidth }}>
        {FIXED_RESULT_CARDS.map((card, index) => {
          const isHovered = hoveredIndex === index;
          const baseLeft = index * (cardWidth - overlap);
          let offsetX = 0;

          if (hoveredIndex !== null) {
            if (index < hoveredIndex) offsetX = -20;
            if (index > hoveredIndex) offsetX = 20;
          }

          return (
            <button
              key={card.name}
              type="button"
              onClick={() => logClick("tarot_result_card", { card_name: card.name })}
              className="absolute top-0 cursor-pointer border-0 bg-transparent p-0 transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-purple-400/60"
              style={{
                left: baseLeft + offsetX,
                zIndex: isHovered ? 50 : index + 1,
                transform: isHovered ? "translateY(-12px) scale(1.05)" : undefined,
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              aria-label={`${card.label} 결과 카드`}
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
            </button>
          );
        })}
      </div>
    </div>
  );
}
