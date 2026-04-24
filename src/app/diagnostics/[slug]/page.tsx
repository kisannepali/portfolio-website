import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllDiagnostics, getDiagnosticBySlug } from "@/lib/mdx";
import { Badge } from "@/components/ui/Badge";
import { MedicalDisclaimer } from "@/components/mdx/MedicalDisclaimer";
import { Callout } from "@/components/mdx/Callout";
import { PrintButton } from "@/components/ui/PrintButton";
import { ScoringCalculator } from "@/components/diagnostics/ScoringCalculator";
import { MDXRemote } from "next-mdx-remote/rsc";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllDiagnostics().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getDiagnosticBySlug(slug);
  if (!d) return {};
  return { title: d.frontmatter.title, description: d.frontmatter.description };
}

export default async function DiagnosticPage({ params }: Props) {
  const { slug } = await params;
  const diagnostic = getDiagnosticBySlug(slug);
  if (!diagnostic) notFound();

  const { frontmatter, content } = diagnostic;

  return (
    <>
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="teal">{frontmatter.category}</Badge>
            <Badge variant="navy">{frontmatter.type.replace(/-/g, " ")}</Badge>
            {frontmatter.interactive && (
              <Badge variant="green">Interactive Calculator</Badge>
            )}
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
            {frontmatter.title}
          </h1>
          <p className="text-white/60 mb-4">{frontmatter.description}</p>
          <PrintButton label="Print for quick reference" />
        </div>
      </section>

      <section className="py-12 bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {frontmatter.interactive &&
            frontmatter.criteria &&
            frontmatter.interpretations && (
              <ScoringCalculator
                title={frontmatter.title}
                criteria={frontmatter.criteria}
                interpretations={frontmatter.interpretations}
              />
            )}

          <article className="prose prose-lg max-w-none mt-6">
            <MDXRemote
              source={content}
              components={{ Callout }}
            />
          </article>
          <MedicalDisclaimer audience="professional" />
        </div>
      </section>
    </>
  );
}
