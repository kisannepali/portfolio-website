"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export function Affiliations() {
  const { affiliations } = siteConfig;

  return (
    <section
      className="py-16 border-t border-[var(--card-border)]"
      aria-label="Hospital affiliations and memberships"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-[var(--muted-fg)] mb-8">
          Affiliations &amp; Memberships
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {affiliations.map((aff, i) => (
            <motion.div
              key={aff.short}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              title={aff.name}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] hover:border-teal/40 transition-colors cursor-default"
            >
              <span className="w-8 h-8 rounded-lg bg-teal/10 text-teal text-xs font-bold flex items-center justify-center">
                {aff.short.charAt(0)}
              </span>
              <span className="font-heading font-semibold text-sm text-[var(--fg)]">
                {aff.short}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
