import { getAllArticles } from "@/lib/mdx";
import { ArticleListClient } from "@/components/articles/ArticleListClient";

export default function ArticlesPage() {
  const allArticles = getAllArticles();
  const categories = Array.from(new Set(allArticles.map((a) => a.frontmatter.category)));

  return (
    <>
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-teal mb-4 block">
            Medical Knowledge
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
            Articles &amp; Blog
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            Evidence-based medical insights for patients, carers, and healthcare professionals.
          </p>
        </div>
      </section>

      <section className="py-12 bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArticleListClient articles={allArticles} categories={categories} />
        </div>
      </section>
    </>
  );
}
