type TarotCardImageProps = {
  src: string;
  alt: string;
  className?: string;
  reversed?: boolean;
};

export default function TarotCardImage({ src, alt, className = "", reversed = false }: TarotCardImageProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      draggable={false}
      className={`h-full w-full object-contain ${reversed ? "rotate-180" : ""} ${className}`}
    />
  );
}
