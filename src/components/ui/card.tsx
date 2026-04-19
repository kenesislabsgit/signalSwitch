import clsx from "clsx";

export function PremiumCard({
  className,
  children,
  glow
}: {
  className?: string;
  children: React.ReactNode;
  glow?: "teal" | "fire";
}) {
  return (
    <div
      className={clsx(
        "glass animate-in relative overflow-hidden",
        glow === "teal" && "shadow-glow-teal",
        glow === "fire" && "shadow-glow-fire",
        className
      )}
    >
      {children}
    </div>
  );
}

export function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div className={clsx("skeleton rounded-lg", className)} />
  );
}
