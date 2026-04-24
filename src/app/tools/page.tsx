import Link from "next/link";
import { Calculator, Activity } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Health Tools",
  description: "Interactive health tools including BMI calculator and more.",
};

const tools = [
  {
    href: "/tools/bmi-calculator",
    icon: <Calculator className="w-8 h-8" />,
    title: "BMI Calculator",
    description:
      "Calculate your Body Mass Index using metric or imperial units. Includes a visual gauge and WHO reference table.",
    badge: "Free Tool",
  },
  {
    href: "/diagnostics",
    icon: <Activity className="w-8 h-8" />,
    title: "Clinical Scoring Systems",
    description:
      "Interactive calculators for CHA₂DS₂-VASc, Wells Score, CURB-65, and other validated clinical scoring tools.",
    badge: "Professionals",
  },
];

export default function ToolsPage() {
  return (
    <>
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-teal mb-4 block">
            Patient &amp; Clinical Tools
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
            Health Tools
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            Free interactive tools to help patients understand their health and support clinical decision-making.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-6">
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-8 hover:border-teal/40 hover:shadow-lg hover:shadow-teal/5 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-teal/10 text-teal flex items-center justify-center mb-5 group-hover:bg-teal group-hover:text-white transition-colors duration-300">
                  {tool.icon}
                </div>
                <div className="mb-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-teal">
                    {tool.badge}
                  </span>
                </div>
                <h2 className="font-heading text-xl font-bold text-[var(--fg)] mb-3 group-hover:text-teal transition-colors">
                  {tool.title}
                </h2>
                <p className="text-sm text-[var(--muted-fg)] leading-relaxed">
                  {tool.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
