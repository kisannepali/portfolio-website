"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function CTABanner() {
  return (
    <section
      className="py-20 bg-navy relative overflow-hidden"
      aria-label="Call to action"
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-teal/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-gold/8 blur-3xl" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal mb-4">
            Get In Touch
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            Have a health concern?
            <br />
            Get in touch today.
          </h2>
          <p className="text-white/60 text-base mb-10 max-w-xl mx-auto">
            Whether you need a consultation, a second opinion, or have questions
            about your cardiac health — I&apos;m here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-teal text-white font-semibold text-sm hover:bg-teal-dark transition-all shadow-lg shadow-teal/20"
            >
              Book Appointment
              <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition-all"
            >
              <Phone className="w-4 h-4" aria-hidden />
              Call Clinic
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
