import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  reload?: boolean;
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  reload = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-lg font-display font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-primary/50";

  const variants = {
    primary: "bg-accent-primary text-white hover:opacity-90 shadow-md",
    secondary:
      "bg-transparent border-2 border-accent-primary text-accent-primary hover:bg-accent-primary/5",
    ghost: "bg-transparent text-text-secondary hover:text-text-primary",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const classes =
    baseStyles +
    " " +
    variants[variant] +
    " " +
    sizes[size] +
    " " +
    (disabled ? "opacity-50 cursor-not-allowed" : "") +
    " " +
    className;

  if (href) {
    if (reload) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
}
