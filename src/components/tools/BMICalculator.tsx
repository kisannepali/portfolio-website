"use client";

import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";

type Unit = "metric" | "imperial";

interface BMICategory {
  label: string;
  color: string;
  textColor: string;
  range: string;
  note: string;
}

const categories: BMICategory[] = [
  {
    label: "Underweight",
    color: "bg-blue-500",
    textColor: "text-blue-600 dark:text-blue-400",
    range: "< 18.5",
    note: "May indicate nutritional deficiency. Consult your doctor.",
  },
  {
    label: "Normal Weight",
    color: "bg-green-500",
    textColor: "text-green-600 dark:text-green-400",
    range: "18.5 – 24.9",
    note: "Associated with lower risk of chronic disease. Maintain healthy habits.",
  },
  {
    label: "Overweight",
    color: "bg-amber-500",
    textColor: "text-amber-600 dark:text-amber-400",
    range: "25.0 – 29.9",
    note: "Increased risk of cardiovascular disease and diabetes.",
  },
  {
    label: "Obese",
    color: "bg-red-500",
    textColor: "text-red-600 dark:text-red-400",
    range: "≥ 30.0",
    note: "Associated with significantly higher health risks. Medical guidance recommended.",
  },
];

function getBMICategory(bmi: number): BMICategory {
  if (bmi < 18.5) return categories[0];
  if (bmi < 25) return categories[1];
  if (bmi < 30) return categories[2];
  return categories[3];
}

function getGaugePosition(bmi: number): number {
  // Map BMI 10–45 to 0–100%
  const clamped = Math.max(10, Math.min(45, bmi));
  return ((clamped - 10) / 35) * 100;
}

export function BMICalculator() {
  const [unit, setUnit] = useState<Unit>("metric");
  const [weight, setWeight] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");

  const computeBMI = useCallback((): number | null => {
    const w = parseFloat(weight);
    if (isNaN(w) || w <= 0) return null;

    if (unit === "metric") {
      const h = parseFloat(heightCm) / 100;
      if (isNaN(h) || h <= 0) return null;
      return w / (h * h);
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inches = parseFloat(heightIn) || 0;
      const totalInches = ft * 12 + inches;
      if (totalInches <= 0) return null;
      return (w * 703) / (totalInches * totalInches);
    }
  }, [unit, weight, heightCm, heightFt, heightIn]);

  const bmi = computeBMI();
  const category = bmi !== null ? getBMICategory(bmi) : null;
  const gaugePos = bmi !== null ? getGaugePosition(bmi) : 0;

  const reset = () => {
    setWeight("");
    setHeightCm("");
    setHeightFt("");
    setHeightIn("");
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Unit toggle */}
      <div className="flex rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-1 mb-6">
        {(["metric", "imperial"] as Unit[]).map((u) => (
          <button
            key={u}
            onClick={() => { setUnit(u); reset(); }}
            className={cn(
              "flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-all",
              unit === u
                ? "bg-teal text-white shadow-sm"
                : "text-[var(--muted-fg)] hover:text-[var(--fg)]"
            )}
          >
            {u === "metric" ? "Metric (kg / cm)" : "Imperial (lbs / ft-in)"}
          </button>
        ))}
      </div>

      {/* Inputs */}
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-[var(--fg)] mb-1.5">
            Weight ({unit === "metric" ? "kg" : "lbs"})
          </label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder={unit === "metric" ? "e.g. 70" : "e.g. 154"}
            min="1"
            step="0.1"
            className="w-full px-4 py-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--bg)] text-[var(--fg)] text-sm focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors placeholder:text-[var(--muted-fg)]"
            aria-label={`Weight in ${unit === "metric" ? "kilograms" : "pounds"}`}
          />
        </div>
        {unit === "metric" ? (
          <div>
            <label className="block text-sm font-medium text-[var(--fg)] mb-1.5">
              Height (cm)
            </label>
            <input
              type="number"
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              placeholder="e.g. 175"
              min="50"
              step="0.5"
              className="w-full px-4 py-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--bg)] text-[var(--fg)] text-sm focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors placeholder:text-[var(--muted-fg)]"
              aria-label="Height in centimeters"
            />
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-[var(--fg)] mb-1.5">
              Height (ft &amp; in)
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                value={heightFt}
                onChange={(e) => setHeightFt(e.target.value)}
                placeholder="ft"
                min="1"
                className="w-full px-3 py-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--bg)] text-[var(--fg)] text-sm focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors placeholder:text-[var(--muted-fg)]"
                aria-label="Feet"
              />
              <input
                type="number"
                value={heightIn}
                onChange={(e) => setHeightIn(e.target.value)}
                placeholder="in"
                min="0"
                max="11"
                className="w-full px-3 py-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--bg)] text-[var(--fg)] text-sm focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors placeholder:text-[var(--muted-fg)]"
                aria-label="Inches"
              />
            </div>
          </div>
        )}
      </div>

      {/* Result */}
      {bmi !== null && category && (
        <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 mb-6">
          <div className="text-center mb-6">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--muted-fg)] mb-1">
              Your BMI
            </div>
            <div className={cn("font-heading text-6xl font-bold", category.textColor)}>
              {bmi.toFixed(1)}
            </div>
            <div className={cn("font-semibold text-lg mt-1", category.textColor)}>
              {category.label}
            </div>
          </div>

          {/* Gauge bar */}
          <div className="mb-6" aria-label={`BMI gauge showing ${bmi.toFixed(1)}`}>
            <div className="h-4 rounded-full overflow-hidden flex mb-2">
              <div className="flex-1 bg-blue-500" title="Underweight" />
              <div className="flex-[1.65] bg-green-500" title="Normal" />
              <div className="flex-1 bg-amber-500" title="Overweight" />
              <div className="flex-1 bg-red-500" title="Obese" />
            </div>
            <div
              className="relative h-4 -mt-5"
              aria-hidden
            >
              <div
                className="absolute top-0 w-4 h-4 bg-white border-2 border-navy rounded-full shadow-md transition-all duration-500"
                style={{ left: `calc(${gaugePos}% - 8px)` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-[var(--muted-fg)] mt-3">
              <span>Underweight</span>
              <span>Normal</span>
              <span>Overweight</span>
              <span>Obese</span>
            </div>
          </div>

          <div className="rounded-xl bg-[var(--bg)] border border-[var(--card-border)] px-4 py-3 text-sm text-[var(--muted-fg)]">
            {category.note}
          </div>
        </div>
      )}

      {/* BMI Reference Table */}
      <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] overflow-hidden">
        <div className="px-5 py-3 border-b border-[var(--card-border)] bg-[var(--bg)]">
          <h3 className="font-semibold text-sm text-[var(--fg)]">BMI Classification (WHO)</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-navy text-white text-xs">
              <th className="px-4 py-2.5 text-left font-semibold">Category</th>
              <th className="px-4 py-2.5 text-left font-semibold">BMI Range</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, i) => (
              <tr
                key={cat.label}
                className={cn(
                  "border-t border-[var(--card-border)] transition-colors",
                  category?.label === cat.label && "bg-teal/5",
                  i % 2 === 0 && category?.label !== cat.label && "bg-[var(--bg)]"
                )}
              >
                <td className="px-4 py-2.5">
                  <span className={cn("font-medium", cat.textColor)}>{cat.label}</span>
                </td>
                <td className="px-4 py-2.5 text-[var(--fg)]">{cat.range}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Disclaimer */}
      <p className="mt-4 text-xs text-[var(--muted-fg)] text-center leading-relaxed">
        This tool is for informational purposes only. BMI does not account for muscle mass, bone density,
        or body fat distribution. Consult your doctor for personalized health advice.
      </p>
    </div>
  );
}
