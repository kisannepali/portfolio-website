import { getAllGuidelines } from "@/lib/mdx";
import { GuidelineListClient } from "@/components/guidelines/GuidelineListClient";

export default function GuidelinesPage() {
  const allGuidelines = getAllGuidelines();
  const categories = Array.from(new Set(allGuidelines.map((g) => g.frontmatter.category)));

  return (
    <>
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-teal mb-4 block">
            Clinical Resources
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
            Medical Guidelines
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            Evidence-based clinical guidelines and treatment protocols for healthcare professionals.
          </p>
          <div className="mt-4 text-amber-300 text-sm">
            ⚠ For healthcare professionals. Individualize patient treatment based on clinical judgment.
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--bg)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <GuidelineListClient guidelines={allGuidelines} categories={categories} />
        </div>
      </section>
    </>
  );
}
