"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionProps {
  title: string;
  children: React.ReactNode;
}

export function Accordion({ title, children }: AccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="my-4 rounded-xl border border-[var(--card-border)] overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-sm font-semibold text-[var(--fg)] bg-[var(--card-bg)] hover:bg-teal/5 transition-colors"
        aria-expanded={open}
      >
        {title}
        <ChevronDown
          className={cn("w-4 h-4 text-teal transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>
      {open && (
        <div className="px-5 pb-5 pt-2 bg-[var(--card-bg)] border-t border-[var(--card-border)] text-sm text-[var(--muted-fg)] leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
}
