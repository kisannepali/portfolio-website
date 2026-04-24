import { AlertTriangle, Info, Lightbulb, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutType = "info" | "warning" | "tip" | "danger";

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}

const config: Record<CalloutType, {
  icon: React.ReactNode;
  border: string;
  bg: string;
  title: string;
  text: string;
}> = {
  info: {
    icon: <Info className="w-5 h-5" />,
    border: "border-blue-500",
    bg: "bg-blue-50 dark:bg-blue-900/20",
    title: "text-blue-700 dark:text-blue-400",
    text: "text-blue-800 dark:text-blue-300",
  },
  warning: {
    icon: <AlertTriangle className="w-5 h-5" />,
    border: "border-amber-500",
    bg: "bg-amber-50 dark:bg-amber-900/20",
    title: "text-amber-700 dark:text-amber-400",
    text: "text-amber-800 dark:text-amber-300",
  },
  tip: {
    icon: <Lightbulb className="w-5 h-5" />,
    border: "border-teal",
    bg: "bg-teal/5",
    title: "text-teal",
    text: "text-teal-dark dark:text-teal-light",
  },
  danger: {
    icon: <AlertTriangle className="w-5 h-5" />,
    border: "border-red-500",
    bg: "bg-red-50 dark:bg-red-900/20",
    title: "text-red-700 dark:text-red-400",
    text: "text-red-800 dark:text-red-300",
  },
};

export function Callout({ type = "info", title, children }: CalloutProps) {
  const c = config[type];
  const defaultTitles: Record<CalloutType, string> = {
    info: "Information",
    warning: "Warning",
    tip: "Clinical Tip",
    danger: "Contraindication",
  };

  return (
    <div
      className={cn(
        "my-6 rounded-xl border-l-4 p-4",
        c.border,
        c.bg
      )}
      role={type === "warning" || type === "danger" ? "alert" : "note"}
    >
      <div className={cn("flex items-center gap-2 font-semibold text-sm mb-2", c.title)}>
        {c.icon}
        {title ?? defaultTitles[type]}
      </div>
      <div className={cn("text-sm leading-relaxed", c.text)}>{children}</div>
    </div>
  );
}
