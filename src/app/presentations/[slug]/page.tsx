import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllPresentations, getPresentationBySlug } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Calendar, Download, ExternalLink } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPresentations().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPresentationBySlug(slug);
  if (!p) return {};
  return { title: p.frontmatter.title, description: p.frontmatter.description };
}

export default async function PresentationPage({ params }: Props) {
  const { slug } = await params;
  const presentation = getPresentationBySlug(slug);
  if (!presentation) notFound();

  const { frontmatter, content } = presentation;
  const allPresentations = getAllPresentations();
  const related = allPresentations
    .filter((p) => p.slug !== slug)
    .slice(0, 2);

  return (
    <>
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {(frontmatter.tags ?? []).map((t) => (
              <Badge key={t} variant="teal">{t}</Badge>
            ))}
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
            {frontmatter.title}
          </h1>
          <p className="text-teal font-medium mb-2">{frontmatter.event}</p>
          <div className="flex items-center gap-2 text-white/50 text-sm">
            <Calendar className="w-4 h-4" aria-hidden />
            {formatDate(frontmatter.date)}
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Embed area */}
          <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] overflow-hidden mb-8">
            {frontmatter.embedUrl ? (
              /* Scribd/SlideShare embed — paste the embed URL from the platform */
              <div className="aspect-[4/3]">
                <iframe
                  src={frontmatter.embedUrl}
                  title={frontmatter.title}
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            ) : frontmatter.pdfUrl ? (
              /* PDF viewer fallback */
              <div className="aspect-[4/3]">
                <object
                  data={frontmatter.pdfUrl}
                  type="application/pdf"
                  className="w-full h-full"
                  title={frontmatter.title}
                >
                  <div className="flex flex-col items-center justify-center h-64 text-[var(--muted-fg)] gap-3">
                    <p className="text-sm">PDF preview not available in this browser.</p>
                    <a
                      href={frontmatter.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal text-sm font-medium hover:underline"
                    >
                      Open PDF
                    </a>
                  </div>
                </object>
              </div>
            ) : (
              /* Placeholder when no embed is configured */
              <div className="aspect-[4/3] flex flex-col items-center justify-center text-[var(--muted-fg)] gap-3 bg-[var(--surface-2,#F1F5F9)] dark:bg-navy-light p-8 text-center">
                <ExternalLink className="w-12 h-12 opacity-20" aria-hidden />
                <p className="text-sm font-medium">Presentation embed</p>
                <p className="text-xs max-w-sm">
                  Add your Scribd or SlideShare embed URL to{" "}
                  <code className="bg-[var(--card-border)] px-1 rounded">embedUrl</code> in{" "}
                  <code className="bg-[var(--card-border)] px-1 rounded">
                    content/presentations/{slug}.mdx
                  </code>
                </p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 mb-10">
            {frontmatter.pdfUrl && (
              <a
                href={frontmatter.pdfUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal text-white text-sm font-semibold hover:bg-teal-dark transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden />
                Download PDF
              </a>
            )}
            {frontmatter.embedUrl && (
              <a
                href={frontmatter.embedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--card-border)] text-sm font-semibold text-[var(--fg)] hover:border-teal hover:text-teal transition-colors"
              >
                <ExternalLink className="w-4 h-4" aria-hidden />
                View on Platform
              </a>
            )}
          </div>

          {/* Description / body */}
          <div className="prose prose-lg max-w-none">
            <MDXRemote source={content} />
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16 bg-[var(--surface-2,#F1F5F9)] dark:bg-navy-light">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-bold text-[var(--fg)] mb-6">
              Other Presentations
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {related.map((p) => (
                <a
                  key={p.slug}
                  href={`/presentations/${p.slug}`}
                  className="group rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 hover:border-teal/40 transition-all"
                >
                  <p className="text-xs text-[var(--muted-fg)] mb-2">{formatDate(p.frontmatter.date)}</p>
                  <h3 className="font-heading font-bold text-[var(--fg)] group-hover:text-teal transition-colors">
                    {p.frontmatter.title}
                  </h3>
                  <p className="text-xs text-teal mt-1">{p.frontmatter.event}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
