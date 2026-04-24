import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const contentDir = path.join(process.cwd(), "content");

export interface ArticleFrontmatter {
  title: string;
  date: string;
  category: string;
  excerpt: string;
  featured?: boolean;
  image?: string;
  tags?: string[];
}

export interface GuidelineFrontmatter {
  title: string;
  category: string;
  lastUpdated: string;
  description: string;
  audience?: string;
}

export interface DiagnosticFrontmatter {
  title: string;
  category: string;
  type: string;
  description: string;
  interactive?: boolean;
  criteria?: Array<{ label: string; points: number }>;
  interpretations?: Array<{
    range: [number, number];
    risk: string;
    color: string;
    recommendation: string;
  }>;
}

export interface PresentationFrontmatter {
  title: string;
  date: string;
  event: string;
  description: string;
  embedType?: "scribd" | "slideshare" | "pdf";
  embedUrl?: string;
  pdfUrl?: string;
  tags?: string[];
  thumbnail?: string;
}

export interface ContentItem<T> {
  slug: string;
  frontmatter: T;
  content: string;
  readTime: number;
}

function getFiles(subdir: string): string[] {
  const dir = path.join(contentDir, subdir);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f));
}

function parseFile<T>(subdir: string, filename: string): ContentItem<T> {
  const slug = filename.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(contentDir, subdir, filename), "utf8");
  const { data, content } = matter(raw);
  const { minutes } = readingTime(content);
  return {
    slug,
    frontmatter: data as T,
    content,
    readTime: Math.max(1, Math.ceil(minutes)),
  };
}

// Articles
export function getAllArticles(): ContentItem<ArticleFrontmatter>[] {
  return getFiles("articles")
    .map((f) => parseFile<ArticleFrontmatter>("articles", f))
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
    );
}

export function getArticleBySlug(slug: string): ContentItem<ArticleFrontmatter> | null {
  const files = getFiles("articles");
  const file = files.find((f) => f.replace(/\.mdx?$/, "") === slug);
  if (!file) return null;
  return parseFile<ArticleFrontmatter>("articles", file);
}

// Guidelines
export function getAllGuidelines(): ContentItem<GuidelineFrontmatter>[] {
  return getFiles("guidelines")
    .map((f) => parseFile<GuidelineFrontmatter>("guidelines", f))
    .sort(
      (a, b) =>
        new Date(b.frontmatter.lastUpdated).getTime() -
        new Date(a.frontmatter.lastUpdated).getTime()
    );
}

export function getGuidelineBySlug(slug: string): ContentItem<GuidelineFrontmatter> | null {
  const files = getFiles("guidelines");
  const file = files.find((f) => f.replace(/\.mdx?$/, "") === slug);
  if (!file) return null;
  return parseFile<GuidelineFrontmatter>("guidelines", file);
}

// Diagnostics
export function getAllDiagnostics(): ContentItem<DiagnosticFrontmatter>[] {
  return getFiles("diagnostics").map((f) =>
    parseFile<DiagnosticFrontmatter>("diagnostics", f)
  );
}

export function getDiagnosticBySlug(slug: string): ContentItem<DiagnosticFrontmatter> | null {
  const files = getFiles("diagnostics");
  const file = files.find((f) => f.replace(/\.mdx?$/, "") === slug);
  if (!file) return null;
  return parseFile<DiagnosticFrontmatter>("diagnostics", file);
}

// Presentations
export function getAllPresentations(): ContentItem<PresentationFrontmatter>[] {
  return getFiles("presentations")
    .map((f) => parseFile<PresentationFrontmatter>("presentations", f))
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
    );
}

export function getPresentationBySlug(slug: string): ContentItem<PresentationFrontmatter> | null {
  const files = getFiles("presentations");
  const file = files.find((f) => f.replace(/\.mdx?$/, "") === slug);
  if (!file) return null;
  return parseFile<PresentationFrontmatter>("presentations", file);
}
