import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "teal" | "gold" | "navy" | "muted" | "green" | "yellow" | "red";
  className?: string;
}

export function Badge({ children, variant = "teal", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
        {
          "bg-teal/10 text-teal": variant === "teal",
          "bg-gold/15 text-gold-dark": variant === "gold",
          "bg-navy/10 text-navy dark:bg-white/10 dark:text-white/80": variant === "navy",
          "bg-[var(--surface-2)] text-[var(--muted-fg)]": variant === "muted",
          "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400": variant === "green",
          "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400": variant === "yellow",
          "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400": variant === "red",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
