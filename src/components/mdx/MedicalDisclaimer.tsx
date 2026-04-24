import { ShieldAlert } from "lucide-react";

interface MedicalDisclaimerProps {
  audience?: "patient" | "professional";
}

export function MedicalDisclaimer({ audience = "patient" }: MedicalDisclaimerProps) {
  const text =
    audience === "professional"
      ? "These guidelines are for healthcare professional reference only. Patient treatment should be individualized based on clinical judgment, patient-specific factors, and current best evidence."
      : "This content is for informational and educational purposes only. It does not constitute medical advice and should not replace consultation with a qualified healthcare professional.";

  return (
    <aside className="mt-10 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 dark:border-amber-900/40 dark:bg-amber-900/10 p-4">
      <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" aria-hidden />
      <p className="text-sm text-amber-800 dark:text-amber-300 leading-relaxed">
        <strong className="font-semibold">Disclaimer:</strong> {text}
      </p>
    </aside>
  );
}
