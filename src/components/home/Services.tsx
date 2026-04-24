"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Heart,
  Activity,
  Stethoscope,
  ClipboardList,
  BookOpen,
  Users,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />,
  Stethoscope: <Stethoscope className="w-6 h-6" />,
  ClipboardList: <ClipboardList className="w-6 h-6" />,
  BookOpen: <BookOpen className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
};

export function Services() {
  const { services } = siteConfig;

  return (
    <section className="py-24 bg-[var(--bg)]" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="What I Offer"
          title="Areas of Expertise"
          subtitle="Comprehensive orthopaedic care delivered with clinical excellence and compassionate attention to each patient's individual needs."
          center
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 hover:border-teal/40 hover:shadow-lg hover:shadow-teal/5 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-teal/10 text-teal flex items-center justify-center mb-4 group-hover:bg-teal group-hover:text-white transition-colors duration-300">
                {iconMap[service.icon] ?? <Heart className="w-6 h-6" />}
              </div>
              <h3 className="font-heading font-bold text-base text-[var(--fg)] mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-[var(--muted-fg)] leading-relaxed">
                {service.description}
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-1 text-sm text-teal font-medium hover:gap-2 transition-all"
              >
                Learn More <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
