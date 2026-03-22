import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "gold" | "outline";
  className?: string;
}

export default function Badge({
  children,
  variant = "gold",
  className = "",
}: BadgeProps) {
  const styles =
    variant === "gold"
      ? "bg-gold text-background"
      : "border border-gold text-gold";

  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-bold font-heading tracking-wider uppercase rounded ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
