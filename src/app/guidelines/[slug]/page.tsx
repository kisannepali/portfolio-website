import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllGuidelines, getGuidelineBySlug } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { MedicalDisclaimer } from "@/components/mdx/MedicalDisclaimer";
import { Callout } from "@/components/mdx/Callout";
import { Accordion } from "@/components/mdx/Accordion";
import { DrugTable } from "@/components/mdx/DrugTable";
import { PrintButton } from "@/components/ui/PrintButton";
import { Calendar } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllGuidelines().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuidelineBySlug(slug);
  if (!g) return {};
  return { title: g.frontmatter.title, description: g.frontmatter.description };
}

export default async function GuidelinePage({ params }: Props) {
  const { slug } = await params;
  const guideline = getGuidelineBySlug(slug);
  if (!guideline) notFound();

  const { frontmatter, content } = guideline;

  return (
    <>
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge variant="teal">{frontmatter.category}</Badge>
            {frontmatter.audience === "healthcare-professionals" && (
              <Badge variant="gold">Healthcare Professionals</Badge>
            )}
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
            {frontmatter.title}
          </h1>
          <p className="text-white/60 mb-6">{frontmatter.description}</p>
          <div className="flex flex-wrap items-center gap-5 text-sm text-white/50">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" aria-hidden />
              Last updated: {formatDate(frontmatter.lastUpdated)}
            </span>
            <PrintButton label="Print" />
          </div>
        </div>
      </section>

      <section className="py-12 bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="prose prose-lg max-w-none">
            <MDXRemote
              source={content}
              components={{ Callout, Accordion, DrugTable }}
            />
          </article>
          <MedicalDisclaimer audience="professional" />
        </div>
      </section>
    </>
  );
}
