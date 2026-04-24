"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Calendar, Presentation } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import type { PresentationFrontmatter } from "@/lib/mdx";

interface PresentationItem {
  slug: string;
  frontmatter: PresentationFrontmatter;
}

interface Props {
  presentations: PresentationItem[];
  tags: string[];
}

export function PresentationListClient({ presentations, tags }: Props) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All");

  const filtered = useMemo(() => {
    return presentations.filter((p) => {
      const matchTag = tag === "All" || (p.frontmatter.tags ?? []).includes(tag);
      const q = query.toLowerCase();
      const matchQ =
        !q ||
        p.frontmatter.title.toLowerCase().includes(q) ||
        p.frontmatter.description.toLowerCase().includes(q) ||
        p.frontmatter.event.toLowerCase().includes(q);
      return matchTag && matchQ;
    });
  }, [presentations, query, tag]);

  return (
    <div>
      <div className="relative mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-fg)]" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search presentations..."
          aria-label="Search presentations"
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] text-sm text-[var(--fg)] placeholder:text-[var(--muted-fg)] focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors"
        />
      </div>
      <div className="flex flex-wrap gap-2 mb-8">
        {["All", ...tags].map((t) => (
          <button
            key={t}
            onClick={() => setTag(t)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all ${
              tag === t
                ? "bg-teal text-white"
                : "border border-[var(--card-border)] text-[var(--muted-fg)] hover:border-teal/40 hover:text-teal"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center py-16 text-[var(--muted-fg)]">No presentations found.</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-6">
          {filtered.map((p) => (
            <Link
              key={p.slug}
              href={`/presentations/${p.slug}`}
              className="group rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] overflow-hidden hover:border-teal/40 hover:shadow-lg hover:shadow-teal/5 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="aspect-[16/9] bg-gradient-to-br from-navy to-navy-light flex items-center justify-center">
                {p.frontmatter.thumbnail ? (
                  <img
                    src={p.frontmatter.thumbnail}
                    alt={p.frontmatter.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="text-teal/20">
                    <Presentation className="w-16 h-16" aria-hidden />
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3 text-xs text-[var(--muted-fg)]">
                  <Calendar className="w-3.5 h-3.5" aria-hidden />
                  {formatDate(p.frontmatter.date)}
                </div>
                <h2 className="font-heading font-bold text-[var(--fg)] group-hover:text-teal transition-colors line-clamp-2 mb-2">
                  {p.frontmatter.title}
                </h2>
                <p className="text-xs text-teal font-medium mb-2">{p.frontmatter.event}</p>
                <p className="text-sm text-[var(--muted-fg)] line-clamp-2">
                  {p.frontmatter.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(p.frontmatter.tags ?? []).map((t) => (
                    <Badge key={t} variant="muted">{t}</Badge>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
