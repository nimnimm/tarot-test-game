type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "tarot" | "retro";
};

export default function Button({
  variant = "tarot",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseClass =
    variant === "retro"
      ? "retro-button"
      : "rounded-md bg-purple-600 px-4 py-2 text-white transition hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 disabled:opacity-50";

  return (
    <button type="button" className={`${baseClass} ${className}`} {...props}>
      {children}
    </button>
  );
}
