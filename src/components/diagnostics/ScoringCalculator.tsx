"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface Criterion {
  label: string;
  points: number;
}

interface Interpretation {
  range: [number, number];
  risk: string;
  color: string;
  recommendation: string;
}

interface ScoringCalculatorProps {
  title: string;
  criteria: Criterion[];
  interpretations: Interpretation[];
  maxScore?: number;
}

export function ScoringCalculator({
  title,
  criteria,
  interpretations,
  maxScore,
}: ScoringCalculatorProps) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const score = criteria.reduce(
    (acc, c, i) => acc + (checked[i] ? c.points : 0),
    0
  );

  const totalMax = maxScore ?? criteria.reduce((a, c) => a + c.points, 0);

  const interpretation = interpretations.find(
    (interp) => score >= interp.range[0] && score <= interp.range[1]
  );

  const colorMap: Record<string, string> = {
    green: "bg-green-100 border-green-500 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    yellow: "bg-amber-100 border-amber-500 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    red: "bg-red-100 border-red-500 text-red-800 dark:bg-red-900/30 dark:text-red-300",
    blue: "bg-blue-100 border-blue-500 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  };

  const toggle = (i: number) =>
    setChecked((prev) => ({ ...prev, [i]: !prev[i] }));

  const reset = () => setChecked({});

  const pct = totalMax > 0 ? (score / totalMax) * 100 : 0;

  return (
    <div className="my-8 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] overflow-hidden not-prose">
      <div className="bg-navy px-6 py-4">
        <h3 className="font-heading text-white font-bold text-base">{title} — Interactive Calculator</h3>
        <p className="text-white/60 text-xs mt-1">Check all criteria that apply to the patient</p>
      </div>

      <div className="p-6">
        {/* Criteria list */}
        <fieldset>
          <legend className="sr-only">Criteria for {title}</legend>
          <div className="space-y-2">
            {criteria.map((criterion, i) => (
              <label
                key={i}
                className={cn(
                  "flex items-center justify-between gap-4 px-4 py-3 rounded-xl border cursor-pointer transition-all select-none",
                  checked[i]
                    ? "border-teal bg-teal/5"
                    : "border-[var(--card-border)] hover:border-teal/40 hover:bg-teal/5"
                )}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-teal rounded"
                    checked={!!checked[i]}
                    onChange={() => toggle(i)}
                    aria-label={criterion.label}
                  />
                  <span className="text-sm text-[var(--fg)]">{criterion.label}</span>
                </div>
                <span
                  className={cn(
                    "shrink-0 w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center transition-colors",
                    checked[i]
                      ? "bg-teal text-white"
                      : "bg-[var(--card-border)] text-[var(--muted-fg)]"
                  )}
                >
                  +{criterion.points}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Score display */}
        <div className="mt-6 p-5 rounded-xl bg-[var(--bg)] border border-[var(--card-border)]">
          <div className="flex items-end justify-between mb-3">
            <div>
              <span className="text-xs text-[var(--muted-fg)] font-medium uppercase tracking-wide">
                Total Score
              </span>
              <div className="font-heading text-5xl font-bold text-[var(--fg)] leading-none mt-1">
                {score}
                <span className="text-xl text-[var(--muted-fg)] font-normal">/{totalMax}</span>
              </div>
            </div>
            <button
              onClick={reset}
              className="text-xs text-[var(--muted-fg)] hover:text-teal transition-colors underline"
            >
              Reset
            </button>
          </div>

          {/* Progress bar */}
          <div className="h-2 rounded-full bg-[var(--card-border)] overflow-hidden mb-4">
            <div
              className="h-full rounded-full bg-teal transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>

          {/* Interpretation */}
          {interpretation && (
            <div
              className={cn(
                "rounded-lg border-l-4 px-4 py-3",
                colorMap[interpretation.color] ??
                  "bg-gray-100 border-gray-500 text-gray-800"
              )}
            >
              <div className="font-semibold text-sm mb-1">
                Risk: {interpretation.risk}
              </div>
              <div className="text-sm">{interpretation.recommendation}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
