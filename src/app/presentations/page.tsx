import { getAllPresentations } from "@/lib/mdx";
import { PresentationListClient } from "@/components/presentations/PresentationListClient";

export default function PresentationsPage() {
  const allPresentations = getAllPresentations();
  const tags = Array.from(new Set(allPresentations.flatMap((p) => p.frontmatter.tags ?? [])));

  return (
    <>
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-teal mb-4 block">
            Academic Work
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
            Presentations
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            Medical presentations delivered at conferences, seminars, and educational events.
          </p>
        </div>
      </section>

      <section className="py-12 bg-[var(--bg)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <PresentationListClient presentations={allPresentations} tags={tags} />
        </div>
      </section>
    </>
  );
}
