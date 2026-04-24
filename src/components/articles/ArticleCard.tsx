import Link from "next/link";
import { Clock, Calendar, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import type { ArticleFrontmatter } from "@/lib/mdx";

interface ArticleCardProps {
  slug: string;
  frontmatter: ArticleFrontmatter;
  readTime: number;
}

export function ArticleCard({ slug, frontmatter, readTime }: ArticleCardProps) {
  const { title, date, category, excerpt, image } = frontmatter;

  return (
    <Link
      href={`/articles/${slug}`}
      className="group block rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] overflow-hidden hover:border-teal/40 hover:shadow-lg hover:shadow-teal/5 hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="aspect-[16/9] bg-gradient-to-br from-navy to-navy-light relative overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-teal/20">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm4 18H6V4h7v5h5v11z" />
              </svg>
            </div>
          </div>
        )}
        <div className="absolute top-3 left-3">
          <Badge variant="teal">{category}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-3 text-xs text-[var(--muted-fg)] mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" aria-hidden />
            {formatDate(date)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" aria-hidden />
            {readTime} min read
          </span>
        </div>
        <h3 className="font-heading font-bold text-[var(--fg)] text-base leading-snug mb-2 group-hover:text-teal transition-colors line-clamp-2">
          {title}
        </h3>
        <p className="text-sm text-[var(--muted-fg)] leading-relaxed line-clamp-2">
          {excerpt}
        </p>
      </div>
    </Link>
  );
}
