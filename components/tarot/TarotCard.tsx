"use client";

import TarotCardImage from "./TarotCardImage";

type TarotCardProps = {
  index: number;
  isSelected: boolean;
  isRevealed?: boolean;
  frontSrc?: string;
  reversed?: boolean;
  label?: string;
  onSelect?: (index: number) => void;
  disabled?: boolean;
  compact?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
};

export default function TarotCard({
  index,
  isSelected,
  isRevealed = false,
  frontSrc,
  reversed = false,
  label,
  onSelect,
  disabled = false,
  compact = false,
  className = "",
  style,
  onMouseEnter,
  onMouseLeave,
}: TarotCardProps) {
  const handleClick = () => {
    if (!disabled && !isSelected && onSelect) {
      onSelect(index);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === " ") && !disabled && !isSelected && onSelect) {
      e.preventDefault();
      onSelect(index);
    }
  };

  return (
    <div
      role="button"
      tabIndex={disabled || isSelected ? -1 : 0}
      aria-label={isRevealed ? label ?? `타로카드 ${index + 1}` : `타로카드 뒷면 ${index + 1}`}
      aria-pressed={isSelected}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={style}
      className={`relative shrink-0 cursor-pointer transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-purple-400/60 ${
        compact
          ? isSelected
            ? "scale-105 z-20"
            : ""
          : isSelected
            ? "scale-110 -translate-y-4 z-20"
            : "hover:scale-105 hover:-translate-y-3 hover:z-10"
      } ${disabled && !isSelected ? "pointer-events-none" : ""} ${className}`}
    >
      <div
        className={`relative overflow-hidden rounded-lg border-2 border-amber-600/60 shadow-lg shadow-purple-900/50 ${
          compact ? "mx-auto h-28 w-[4.5rem]" : "h-44 w-28 sm:h-52 sm:w-32 md:h-56 md:w-36"
        } ${isRevealed ? "card-flip" : ""}`}
      >
        {isRevealed && frontSrc ? (
          <TarotCardImage
            src={frontSrc}
            alt={label ?? "타로카드"}
            reversed={reversed}
          />
        ) : (
          <TarotCardImage src="/images/tarot/card-back.svg" alt="타로카드 뒷면" />
        )}
      </div>
    </div>
  );
}
