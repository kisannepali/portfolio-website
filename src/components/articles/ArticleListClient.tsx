"use client";

import { useState, useMemo } from "react";
import { ArticleCard } from "./ArticleCard";
import { Search } from "lucide-react";
import type { ArticleFrontmatter } from "@/lib/mdx";

interface ArticleItem {
  slug: string;
  frontmatter: ArticleFrontmatter;
  readTime: number;
}

interface ArticleListClientProps {
  articles: ArticleItem[];
  categories: string[];
}

const ARTICLES_PER_PAGE = 9;

export function ArticleListClient({ articles, categories }: ArticleListClientProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchCat = category === "All" || a.frontmatter.category === category;
      const q = query.toLowerCase();
      const matchQ =
        !q ||
        a.frontmatter.title.toLowerCase().includes(q) ||
        a.frontmatter.excerpt.toLowerCase().includes(q) ||
        (a.frontmatter.tags ?? []).some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [articles, query, category]);

  const totalPages = Math.ceil(filtered.length / ARTICLES_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ARTICLES_PER_PAGE, page * ARTICLES_PER_PAGE);

  const handleSearch = (v: string) => { setQuery(v); setPage(1); };
  const handleCategory = (c: string) => { setCategory(c); setPage(1); };

  return (
    <div>
      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-fg)]" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search articles..."
          aria-label="Search articles"
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] text-sm text-[var(--fg)] placeholder:text-[var(--muted-fg)] focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors"
        />
      </div>
      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter by category">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={category === c}
            onClick={() => handleCategory(c)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              category === c
                ? "bg-teal text-white"
                : "border border-[var(--card-border)] text-[var(--muted-fg)] hover:border-teal/40 hover:text-teal"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {paginated.length === 0 ? (
        <div className="text-center py-20 text-[var(--muted-fg)]">
          No articles found. Try a different search or category.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {paginated.map((article) => (
              <ArticleCard
                key={article.slug}
                slug={article.slug}
                frontmatter={article.frontmatter}
                readTime={article.readTime}
              />
            ))}
          </div>
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 rounded-lg border border-[var(--card-border)] text-sm text-[var(--muted-fg)] hover:border-teal hover:text-teal disabled:opacity-40 disabled:pointer-events-none transition-colors"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  aria-current={p === page ? "page" : undefined}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                    p === page
                      ? "bg-teal text-white"
                      : "border border-[var(--card-border)] text-[var(--muted-fg)] hover:border-teal hover:text-teal"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 rounded-lg border border-[var(--card-border)] text-sm text-[var(--muted-fg)] hover:border-teal hover:text-teal disabled:opacity-40 disabled:pointer-events-none transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
