"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Calendar, ChevronRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import type { GuidelineFrontmatter } from "@/lib/mdx";

interface GuidelineItem {
  slug: string;
  frontmatter: GuidelineFrontmatter;
}

interface Props {
  guidelines: GuidelineItem[];
  categories: string[];
}

export function GuidelineListClient({ guidelines, categories }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return guidelines.filter((g) => {
      const matchCat = category === "All" || g.frontmatter.category === category;
      const q = query.toLowerCase();
      const matchQ =
        !q ||
        g.frontmatter.title.toLowerCase().includes(q) ||
        g.frontmatter.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [guidelines, query, category]);

  return (
    <div>
      <div className="relative mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-fg)]" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search guidelines..."
          aria-label="Search guidelines"
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] text-sm text-[var(--fg)] placeholder:text-[var(--muted-fg)] focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors"
        />
      </div>
      <div className="flex flex-wrap gap-2 mb-8">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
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
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <p className="text-center py-16 text-[var(--muted-fg)]">No guidelines found.</p>
        ) : (
          filtered.map((g) => (
            <Link
              key={g.slug}
              href={`/guidelines/${g.slug}`}
              className="group flex items-center gap-5 p-5 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] hover:border-teal/40 hover:shadow-md hover:shadow-teal/5 transition-all duration-300"
            >
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge variant="teal">{g.frontmatter.category}</Badge>
                  <span className="flex items-center gap-1 text-xs text-[var(--muted-fg)]">
                    <Calendar className="w-3 h-3" aria-hidden />
                    Updated {formatDate(g.frontmatter.lastUpdated)}
                  </span>
                </div>
                <h2 className="font-heading font-bold text-[var(--fg)] group-hover:text-teal transition-colors truncate">
                  {g.frontmatter.title}
                </h2>
                <p className="text-sm text-[var(--muted-fg)] mt-1 line-clamp-1">
                  {g.frontmatter.description}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-[var(--muted-fg)] group-hover:text-teal transition-colors shrink-0" aria-hidden />
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
