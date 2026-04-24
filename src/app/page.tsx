import { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { Services } from "@/components/home/Services";
import { Testimonials } from "@/components/home/Testimonials";
import { CTABanner } from "@/components/home/CTABanner";
import { Affiliations } from "@/components/home/Affiliations";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { getAllArticles } from "@/lib/mdx";
import { SectionHeader } from "@/components/ui/SectionHeader";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: siteConfig.seo.siteName,
  description: siteConfig.seo.defaultDescription,
};

export default function HomePage() {
  const articles = getAllArticles().slice(0, 3);

  return (
    <>
      <Hero />
      <Stats />
      <Affiliations />
      <Services />

      {/* Latest Articles */}
      {articles.length > 0 && (
        <section
          className="py-24 bg-[var(--surface-2,#F1F5F9)] dark:bg-navy-light"
          aria-labelledby="articles-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
              <SectionHeader
                label="Medical Knowledge"
                title="Latest Articles"
                subtitle="Evidence-based medical content for patients and healthcare professionals."
              />
              <Link
                href="/articles"
                className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-teal hover:gap-3 transition-all whitespace-nowrap mb-12"
              >
                View All <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <ArticleCard
                  key={article.slug}
                  slug={article.slug}
                  frontmatter={article.frontmatter}
                  readTime={article.readTime}
                />
              ))}
            </div>
            <div className="mt-8 text-center sm:hidden">
              <Link
                href="/articles"
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal"
              >
                View All Articles <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      )}

      <Testimonials />
      <CTABanner />
    </>
  );
}
