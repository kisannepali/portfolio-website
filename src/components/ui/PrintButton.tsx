"use client";

import { Printer } from "lucide-react";

export function PrintButton({ label = "Print" }: { label?: string }) {
  return (
    <button
      onClick={() => window.print()}
      className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors no-print"
      aria-label={label}
    >
      <Printer className="w-4 h-4" aria-hidden />
      {label}
    </button>
  );
}
