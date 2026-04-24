"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface Heading {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents({ content }: { content: string }) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const articleEl = document.querySelector("article");
    if (!articleEl) return;

    const els = Array.from(
      articleEl.querySelectorAll<HTMLHeadingElement>("h2, h3")
    );

    const parsed: Heading[] = els.map((el) => ({
      id: el.id,
      text: el.textContent ?? "",
      level: parseInt(el.tagName[1]),
    }));

    setHeadings(parsed);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0% -75% 0%" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [content]);

  if (headings.length < 2) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="hidden xl:block sticky top-28 w-64 shrink-0"
    >
      <p className="text-xs font-bold uppercase tracking-widest text-[var(--muted-fg)] mb-4">
        On This Page
      </p>
      <ul className="space-y-1">
        {headings.map((h, i) => (
          <li key={`${h.id}-${i}`} className={h.level === 3 ? "pl-4" : ""}>
            <a
              href={`#${h.id}`}
              className={cn(
                "block text-sm py-1 transition-colors leading-snug",
                active === h.id
                  ? "text-teal font-medium"
                  : "text-[var(--muted-fg)] hover:text-[var(--fg)]"
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
