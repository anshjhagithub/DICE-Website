import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center px-5 py-2.5 rounded-xl font-semibold transition-all duration-200";
  const variants = {
    primary: "btn-primary bg-dice-primary text-white hover:bg-[var(--dice-primary-hover)] shadow-md hover:shadow-glow-primary",
    secondary:
      "btn-secondary bg-transparent border-2 border-dice-border text-dice-text hover:bg-dice-primary hover:border-dice-primary hover:text-white",
    ghost:
      "bg-transparent text-dice-text hover:bg-dice-bg border border-dice-border rounded-xl",
  };
  const combined = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combined}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={combined}>
      {children}
    </button>
  );
}
