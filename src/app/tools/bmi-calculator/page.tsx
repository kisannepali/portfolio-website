import type { Metadata } from "next";
import { BMICalculator } from "@/components/tools/BMICalculator";

export const metadata: Metadata = {
  title: "BMI Calculator",
  description:
    "Calculate your Body Mass Index (BMI) using metric or imperial units. Includes visual gauge and WHO reference table.",
};

export default function BMICalculatorPage() {
  return (
    <>
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-teal mb-4 block">
            Health Tools
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
            BMI Calculator
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            Calculate your Body Mass Index and understand what it means for your health.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[var(--bg)]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <BMICalculator />
        </div>
      </section>

      <section className="py-12 bg-[var(--surface-2,#F1F5F9)] dark:bg-navy-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[var(--fg)] mb-6">
            Understanding BMI
          </h2>
          <div className="prose prose-sm max-w-none text-[var(--muted-fg)]">
            <p>
              <strong className="text-[var(--fg)]">Body Mass Index (BMI)</strong> is a simple calculation
              using height and weight to screen for weight-related health categories. While BMI is a
              useful screening tool, it has limitations — it does not account for muscle mass,
              bone density, or body fat distribution.
            </p>
            <p>
              Athletes may have a high BMI due to muscle mass while having low body fat. Older adults
              may have a normal BMI but carry excess fat. Always consult a healthcare professional for
              a comprehensive health assessment.
            </p>
            <h3 className="text-[var(--fg)]">Factors that affect healthy weight</h3>
            <ul>
              <li>Age and gender</li>
              <li>Muscle mass and body composition</li>
              <li>Ethnicity (different thresholds apply for some populations)</li>
              <li>Existing medical conditions</li>
              <li>Family history</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
