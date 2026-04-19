import clsx from "clsx";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

interface PremiumButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function PremiumButton({
  variant = "primary",
  className,
  children,
  ...props
}: PremiumButtonProps) {
  return (
    <button
      className={clsx(
        variant === "primary" && "btn-primary",
        variant === "secondary" && "btn-secondary",
        variant === "danger" && "btn-danger",
        variant === "ghost" && "btn-ghost",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
