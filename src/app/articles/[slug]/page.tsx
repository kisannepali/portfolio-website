import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllArticles, getArticleBySlug } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ShareButtons } from "@/components/articles/ShareButtons";
import { ReadingProgress } from "@/components/articles/ReadingProgress";
import { TableOfContents } from "@/components/articles/TableOfContents";
import { MedicalDisclaimer } from "@/components/mdx/MedicalDisclaimer";
import { DoctorPhoto } from "@/components/ui/DoctorPhoto";
import { siteConfig } from "@/config/site";
import { Calendar, Clock, User } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Callout } from "@/components/mdx/Callout";
import { Accordion } from "@/components/mdx/Accordion";
import { DrugTable } from "@/components/mdx/DrugTable";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.frontmatter.title,
    description: article.frontmatter.excerpt,
    openGraph: {
      title: article.frontmatter.title,
      description: article.frontmatter.excerpt,
      type: "article",
      publishedTime: article.frontmatter.date,
    },
  };
}

const mdxComponents = {
  Callout,
  Accordion,
  DrugTable,
  MedicalDisclaimer,
};

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const { frontmatter, content, readTime } = article;
  const pageUrl = `${siteConfig.seo.siteUrl}/articles/${slug}`;

  const allArticles = getAllArticles();
  const related = allArticles
    .filter((a) => a.slug !== slug && a.frontmatter.category === frontmatter.category)
    .slice(0, 3);

  return (
    <>
      <ReadingProgress />

      {/* Article header */}
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4">
            <Badge variant="teal">{frontmatter.category}</Badge>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            {frontmatter.title}
          </h1>
          <p className="text-white/60 text-lg mb-8">{frontmatter.excerpt}</p>
          <div className="flex flex-wrap items-center gap-5 text-sm text-white/50">
            <span className="flex items-center gap-2">
              <User className="w-4 h-4" aria-hidden />
              {siteConfig.doctor.name}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" aria-hidden />
              {formatDate(frontmatter.date)}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" aria-hidden />
              {readTime} min read
            </span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="py-12 bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-10 xl:gap-16">
            {/* TOC — rendered client-side */}
            <TableOfContents content={content} />

            {/* Main content */}
            <article className="flex-1 min-w-0">
              {frontmatter.image && (
                <img
                  src={frontmatter.image}
                  alt={frontmatter.title}
                  className="w-full rounded-2xl mb-10 aspect-[16/7] object-cover"
                />
              )}
              <div className="prose prose-lg max-w-none">
                <MDXRemote source={content} components={mdxComponents} />
              </div>

              {frontmatter.tags && frontmatter.tags.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-2">
                  {frontmatter.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs border border-[var(--card-border)] text-[var(--muted-fg)]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Share */}
              <div className="mt-10 pt-8 border-t border-[var(--card-border)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <ShareButtons title={frontmatter.title} url={pageUrl} />
              </div>

              {/* Author card */}
              <div className="mt-10 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 flex gap-5 items-center">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-teal/30 shrink-0">
                  <DoctorPhoto
                    src={siteConfig.doctor.photo}
                    alt={siteConfig.doctor.name}
                    rounded="full"
                    className="w-16 h-16"
                  />
                </div>
                <div>
                  <div className="font-heading font-bold text-[var(--fg)]">
                    {siteConfig.doctor.name}
                  </div>
                  <div className="text-sm text-teal mb-1">{siteConfig.doctor.credentials}</div>
                  <p className="text-xs text-[var(--muted-fg)] leading-relaxed">
                    {siteConfig.doctor.specialization} — {siteConfig.doctor.tagline}
                  </p>
                </div>
              </div>

              <MedicalDisclaimer />
            </article>
          </div>
        </div>
      </section>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="py-16 bg-[var(--surface-2,#F1F5F9)] dark:bg-navy-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-bold text-[var(--fg)] mb-8">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((a) => (
                <ArticleCard
                  key={a.slug}
                  slug={a.slug}
                  frontmatter={a.frontmatter}
                  readTime={a.readTime}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
