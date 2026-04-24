"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Award, Users, BookOpen, Star } from "lucide-react";

interface StatItem {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
}

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);

    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {target >= 1000 ? `${(count / 1000).toFixed(0)}K` : count}
      {suffix}
    </span>
  );
}

export function Stats() {
  const { stats } = siteConfig;
  const items: StatItem[] = [
    {
      icon: <Star className="w-6 h-6" />,
      value: stats.yearsExperience,
      suffix: "+",
      label: "Years of Experience",
    },
    {
      icon: <Users className="w-6 h-6" />,
      value: stats.patientsTreated,
      suffix: "+",
      label: "Patients Treated",
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      value: stats.publications,
      suffix: "+",
      label: "Publications",
    },
    {
      icon: <Award className="w-6 h-6" />,
      value: stats.awards,
      suffix: "",
      label: "Awards & Honours",
    },
  ];

  return (
    <section className="py-16 bg-teal" aria-label="Key statistics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/15 text-white mb-3 mx-auto">
                {item.icon}
              </div>
              <div className="font-heading text-4xl font-bold text-white">
                <CountUp target={item.value} suffix={item.suffix} />
              </div>
              <div className="text-white/70 text-sm mt-1">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
