"use client";

import { useState } from "react";
import { Link2, Check } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url: string;
}

function ShareIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-8 h-8 rounded-lg border border-[var(--card-border)] flex items-center justify-center text-[var(--muted-fg)] hover:bg-teal hover:text-white hover:border-transparent transition-all"
    >
      {children}
    </a>
  );
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-[var(--muted-fg)] font-medium mr-1">Share:</span>

      {/* Twitter/X */}
      <ShareIcon
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
        label="Share on Twitter"
      >
        <svg width="13" height="13" fill="currentColor" viewBox="0 0 300 300" aria-hidden>
          <path d="M178.57 127.15 290.27 0h-26.46l-97.03 110.38L89.34 0H0l117.13 166.93L0 300.25h26.46l102.4-116.59 81.8 116.59h89.34M36.01 19.54H76.66l187.13 262.13h-40.66" />
        </svg>
      </ShareIcon>

      {/* Facebook */}
      <ShareIcon
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        label="Share on Facebook"
      >
        <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      </ShareIcon>

      {/* LinkedIn */}
      <ShareIcon
        href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`}
        label="Share on LinkedIn"
      >
        <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      </ShareIcon>

      {/* Copy link */}
      <button
        onClick={copyLink}
        aria-label="Copy link"
        className="w-8 h-8 rounded-lg border border-[var(--card-border)] flex items-center justify-center text-[var(--muted-fg)] hover:bg-teal hover:text-white hover:border-transparent transition-all"
      >
        {copied ? (
          <Check className="w-4 h-4 text-green-500" />
        ) : (
          <Link2 className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}
