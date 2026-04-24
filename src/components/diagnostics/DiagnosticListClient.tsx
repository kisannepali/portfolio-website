"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Calculator, ListChecks, GitFork, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { DiagnosticFrontmatter } from "@/lib/mdx";

interface DiagnosticItem {
  slug: string;
  frontmatter: DiagnosticFrontmatter;
}

interface Props {
  diagnostics: DiagnosticItem[];
  categories: string[];
}

const typeIcons: Record<string, React.ReactNode> = {
  "scoring-system": <Calculator className="w-4 h-4" />,
  "classification-criteria": <ListChecks className="w-4 h-4" />,
  "diagnostic-algorithm": <GitFork className="w-4 h-4" />,
};

const typeLabels: Record<string, string> = {
  "scoring-system": "Scoring System",
  "classification-criteria": "Classification Criteria",
  "diagnostic-algorithm": "Diagnostic Algorithm",
};

export function DiagnosticListClient({ diagnostics, categories }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return diagnostics.filter((d) => {
      const matchCat = category === "All" || d.frontmatter.category === category;
      const q = query.toLowerCase();
      const matchQ =
        !q ||
        d.frontmatter.title.toLowerCase().includes(q) ||
        d.frontmatter.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [diagnostics, query, category]);

  return (
    <div>
      <div className="relative mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-fg)]" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search diagnostic criteria..."
          aria-label="Search diagnostic criteria"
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
          <p className="text-center py-16 text-[var(--muted-fg)]">No results found.</p>
        ) : (
          filtered.map((d) => (
            <Link
              key={d.slug}
              href={`/diagnostics/${d.slug}`}
              className="group flex items-center gap-5 p-5 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] hover:border-teal/40 hover:shadow-md transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-teal/10 text-teal flex items-center justify-center shrink-0">
                {typeIcons[d.frontmatter.type] ?? <Calculator className="w-4 h-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <Badge variant="teal">{d.frontmatter.category}</Badge>
                  <span className="text-xs text-[var(--muted-fg)]">
                    {typeLabels[d.frontmatter.type] ?? d.frontmatter.type}
                  </span>
                  {d.frontmatter.interactive && (
                    <span className="text-xs font-semibold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">
                      Interactive
                    </span>
                  )}
                </div>
                <h2 className="font-heading font-bold text-[var(--fg)] group-hover:text-teal transition-colors">
                  {d.frontmatter.title}
                </h2>
                <p className="text-sm text-[var(--muted-fg)] mt-1 line-clamp-1">
                  {d.frontmatter.description}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-[var(--muted-fg)] group-hover:text-teal shrink-0 transition-colors" aria-hidden />
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
