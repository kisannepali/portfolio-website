import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export function SectionHeader({
  label,
  title,
  subtitle,
  center = false,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-12", center && "text-center")}>
      {label && (
        <span
          className={cn(
            "inline-block text-xs font-bold uppercase tracking-widest mb-3",
            light ? "text-teal-light" : "text-teal"
          )}
        >
          {label}
        </span>
      )}
      <h2
        className={cn(
          "font-heading text-3xl sm:text-4xl font-bold leading-tight",
          light ? "text-white" : "text-[var(--fg)]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed max-w-2xl",
            center && "mx-auto",
            light ? "text-white/65" : "text-[var(--muted-fg)]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
