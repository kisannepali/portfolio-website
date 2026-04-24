import { getAllDiagnostics } from "@/lib/mdx";
import { DiagnosticListClient } from "@/components/diagnostics/DiagnosticListClient";

export default function DiagnosticsPage() {
  const allDiagnostics = getAllDiagnostics();
  const categories = Array.from(new Set(allDiagnostics.map((d) => d.frontmatter.category)));

  return (
    <>
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-teal mb-4 block">
            Clinical Tools
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
            Diagnostic Criteria
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            Quick-reference diagnostic criteria, scoring systems, and clinical algorithms.
          </p>
        </div>
      </section>

      <section className="py-12 bg-[var(--bg)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <DiagnosticListClient diagnostics={allDiagnostics} categories={categories} />
        </div>
      </section>
    </>
  );
}
