import type { Metadata } from "next";
import {
  GraduationCap,
  Award,
  Stethoscope,
  BookOpen,
  Users,
  CheckCircle,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { CTABanner } from "@/components/home/CTABanner";
import { MotionSection } from "@/components/ui/MotionSection";
import { DoctorPhoto } from "@/components/ui/DoctorPhoto";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.doctor.name}, ${siteConfig.doctor.credentials}, ${siteConfig.doctor.specialization}.`,
};

const education = [
  {
    degree: "MS – Orthopaedics",
    institution: "All India Institute of Medical Sciences (AIIMS), New Delhi",
    year: "2012 – 2015",
  },
  {
    degree: "MD – General Medicine",
    institution: "Institute of Medicine, Tribhuvan University, Kathmandu",
    year: "2007 – 2010",
  },
  {
    degree: "MBBS",
    institution: "Kathmandu Medical College, Tribhuvan University",
    year: "2000 – 2006",
  },
];

const certifications = [
  "Fellow, Indian Orthopaedic Society (FIOS)",
  "Member, Nepal Orthopaedic Association (NOA)",
  "Certified Orthopaedic Surgeon — Nepal Medical Council",
  "Advanced Trauma Life Support (ATLS) — ACS",
  "Certified in Arthroscopic Surgery",
];

const expertise = [
  "Joint Replacement (Knee, Hip, Shoulder)",
  "Arthroscopic Surgery",
  "Fracture Management & Fixation",
  "Spine Surgery",
  "Sports Injuries",
  "Ligament Reconstruction",
  "Tendon Repair",
  "Paediatric Orthopaedics",
  "Bone Tumour Surgery",
  "Osteoporosis Management",
  "Cartilage Restoration",
  "Trauma Surgery",
];

const memberships = [
  "Nepal Orthopaedic Association (NOA)",
  "Indian Orthopaedic Association (IOA)",
  "Nepal Medical Council",
  "Asia Pacific Orthopaedic Association (APOA)",
  "AO Trauma Network",
];

export default function AboutPage() {
  const { doctor } = siteConfig;

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden" aria-hidden>
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-teal/10 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <MotionSection direction="left">
              <span className="text-xs font-bold uppercase tracking-widest text-teal mb-4 block">
                About the Doctor
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
                {doctor.name}
              </h1>
              <p className="text-teal text-lg font-medium mb-6">
                {doctor.credentials} &mdash; {doctor.specialization}
              </p>
              <p className="text-white/70 leading-relaxed">{doctor.bio}</p>
            </MotionSection>
            <MotionSection direction="right" delay={0.2} className="flex justify-center">
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border-2 border-teal/30 shadow-2xl">
                <DoctorPhoto
                  src={doctor.photo}
                  alt={`${doctor.name} — professional photo`}
                  rounded="2xl"
                  className="w-full h-full"
                />
              </div>
            </MotionSection>
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section className="py-20 bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-teal" aria-hidden />
            </div>
            <h2 className="font-heading text-2xl font-bold text-[var(--fg)]">
              Education &amp; Training
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-[var(--card-border)]" aria-hidden />
            <div className="space-y-8">
              {education.map((edu, i) => (
                <MotionSection key={edu.degree} direction="left" delay={i * 0.1} className="relative pl-14">
                  <div className="absolute left-0 w-10 h-10 rounded-full bg-[var(--card-bg)] border-2 border-teal flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-teal" aria-hidden />
                  </div>
                  <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                      <h3 className="font-heading font-bold text-[var(--fg)]">{edu.degree}</h3>
                      <span className="text-xs text-teal font-semibold bg-teal/10 px-2.5 py-1 rounded-full whitespace-nowrap">
                        {edu.year}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--muted-fg)]">{edu.institution}</p>
                  </div>
                </MotionSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-[var(--surface-2,#F1F5F9)] dark:bg-navy-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
              <Award className="w-5 h-5 text-teal" aria-hidden />
            </div>
            <h2 className="font-heading text-2xl font-bold text-[var(--fg)]">
              Certifications &amp; Licenses
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-start gap-3 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-4"
              >
                <CheckCircle className="w-5 h-5 text-teal shrink-0 mt-0.5" aria-hidden />
                <span className="text-sm text-[var(--fg)]">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20 bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-teal" aria-hidden />
            </div>
            <h2 className="font-heading text-2xl font-bold text-[var(--fg)]">
              Areas of Expertise
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {expertise.map((item) => (
              <span
                key={item}
                className="px-4 py-2 rounded-full border border-teal/30 bg-teal/5 text-teal text-sm font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Memberships */}
      <section className="py-20 bg-[var(--surface-2,#F1F5F9)] dark:bg-navy-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-teal" aria-hidden />
            </div>
            <h2 className="font-heading text-2xl font-bold text-[var(--fg)]">
              Professional Memberships
            </h2>
          </div>
          <div className="space-y-3">
            {memberships.map((m) => (
              <div
                key={m}
                className="flex items-center gap-3 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] px-5 py-3.5"
              >
                <div className="w-2 h-2 rounded-full bg-teal shrink-0" aria-hidden />
                <span className="text-sm text-[var(--fg)]">{m}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-navy text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-6 h-6 text-teal" aria-hidden />
          </div>
          <h2 className="font-heading text-3xl font-bold mb-6">Philosophy of Care</h2>
          <p className="text-white/70 text-lg leading-relaxed mb-4">
            I believe that outstanding medical care begins with truly listening to each patient.
            Every individual brings a unique combination of biology, lifestyle, and values — and
            treatment must reflect that uniqueness.
          </p>
          <p className="text-white/70 leading-relaxed">
            My practice is built on the principles of evidence-based medicine, transparent
            communication, and a genuine partnership with patients in their health journey.
            When patients understand their conditions and participate in decision-making,
            outcomes improve — and that is the standard I hold myself to every day.
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
