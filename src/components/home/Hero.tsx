"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, BookOpen } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Hero() {
  const { doctor } = siteConfig;

  return (
    <section
      className="relative min-h-screen flex items-center bg-navy overflow-hidden"
      aria-label="Hero"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        {/* Gradient mesh */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-teal/10 blur-3xl" />
        <div className="absolute bottom-0 -left-32 w-[500px] h-[500px] rounded-full bg-gold/8 blur-3xl" />
        {/* Grid lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.04]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        {/* Floating geometric shapes */}
        <FloatingShapes />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal mb-4">
                {doctor.specialization}
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
                {doctor.name}
                <span className="block text-2xl sm:text-3xl text-white/60 font-normal mt-2">
                  {doctor.credentials}
                </span>
              </h1>
              <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-xl">
                {doctor.tagline}. Combining clinical expertise with a patient-first
                approach to deliver evidence-based orthopaedic care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-teal text-white font-semibold text-sm hover:bg-teal-dark transition-all shadow-lg shadow-teal/20 hover:shadow-teal/30"
                >
                  <Calendar className="w-4 h-4" aria-hidden />
                  Book Appointment
                </Link>
                <Link
                  href="/articles"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition-all"
                >
                  <BookOpen className="w-4 h-4" aria-hidden />
                  Read Articles
                  <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
            </motion.div>

            {/* Quick stats row */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-14 grid grid-cols-3 gap-6 pt-10 border-t border-white/10"
            >
              {[
                { value: `${siteConfig.stats.yearsExperience}+`, label: "Years Experience" },
                { value: `${(siteConfig.stats.patientsTreated / 1000).toFixed(0)}K+`, label: "Patients Treated" },
                { value: `${siteConfig.stats.publications}+`, label: "Publications" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-heading text-3xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/50 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — doctor photo placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-teal/30 scale-110" aria-hidden />
              <div className="absolute inset-0 rounded-full border border-gold/20 scale-125" aria-hidden />
              {/* Photo container */}
              <div className="w-72 h-72 xl:w-80 xl:h-80 rounded-full overflow-hidden border-4 border-teal/30 shadow-2xl shadow-teal/10 bg-navy-light flex items-center justify-center">
                <img
                  src={doctor.photo}
                  alt={`${doctor.name}, ${doctor.credentials}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const t = e.target as HTMLImageElement;
                    t.style.display = "none";
                    const parent = t.parentElement;
                    if (parent) {
                      parent.innerHTML = `<div class="flex flex-col items-center justify-center text-white/40 gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span style="font-family:sans-serif;font-size:12px">Photo placeholder</span></div>`;
                    }
                  }}
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-teal text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg whitespace-nowrap">
                {doctor.specialization}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden
      >
        <span className="text-white/30 text-xs">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5">
          <div className="w-1 h-1.5 bg-white/40 rounded-full animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}

function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[
        { cx: "10%", cy: "20%", r: 3, delay: 0 },
        { cx: "85%", cy: "15%", r: 2, delay: 0.5 },
        { cx: "75%", cy: "65%", r: 4, delay: 1 },
        { cx: "20%", cy: "70%", r: 2.5, delay: 1.5 },
        { cx: "50%", cy: "85%", r: 2, delay: 0.8 },
        { cx: "92%", cy: "45%", r: 3, delay: 0.3 },
      ].map((dot, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-teal/30"
          style={{
            left: dot.cx,
            top: dot.cy,
            width: dot.r * 2,
            height: dot.r * 2,
          }}
          animate={{ y: [0, -12, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{
            duration: 4,
            delay: dot.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      {/* Cross / plus decoration */}
      {[
        { x: "30%", y: "25%", size: 20 },
        { x: "65%", y: "80%", size: 14 },
        { x: "80%", y: "30%", size: 18 },
      ].map((cross, i) => (
        <motion.svg
          key={`cross-${i}`}
          className="absolute opacity-[0.07]"
          style={{ left: cross.x, top: cross.y }}
          width={cross.size}
          height={cross.size}
          viewBox="0 0 20 20"
          fill="white"
          animate={{ rotate: [0, 90, 0] }}
          transition={{ duration: 12, delay: i * 2, repeat: Infinity, ease: "linear" }}
        >
          <rect x="8" y="0" width="4" height="20" rx="2" />
          <rect x="0" y="8" width="20" height="4" rx="2" />
        </motion.svg>
      ))}
    </div>
  );
}
