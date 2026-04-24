import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
};

export default function TermsPage() {
  return (
    <>
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold text-white">Terms of Use</h1>
        </div>
      </section>
      <section className="py-16 bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
          <p className="text-[var(--muted-fg)]">Last updated: April 2026</p>
          <h2>1. Informational Purpose Only</h2>
          <p className="text-[var(--muted-fg)]">
            The content on this website is provided for informational and educational purposes only. It does not constitute medical advice and is not a substitute for professional medical consultation, diagnosis, or treatment.
          </p>
          <h2>2. No Doctor-Patient Relationship</h2>
          <p className="text-[var(--muted-fg)]">
            Use of this website does not create a doctor-patient relationship. For medical advice specific to your condition, please consult a qualified healthcare professional in person.
          </p>
          <h2>3. Emergency Situations</h2>
          <p className="text-[var(--muted-fg)]">
            This website is not suitable for emergency medical situations. If you are experiencing a medical emergency, please call emergency services (102) or go immediately to your nearest emergency room.
          </p>
          <h2>4. Accuracy of Content</h2>
          <p className="text-[var(--muted-fg)]">
            While every effort is made to ensure the accuracy of medical information published on this site, medical knowledge evolves rapidly. Content may not reflect the most current clinical guidelines.
          </p>
          <h2>5. Intellectual Property</h2>
          <p className="text-[var(--muted-fg)]">
            All content on this website, including articles, guidelines, and presentations, is the intellectual property of the site owner unless otherwise stated. Content may be shared for non-commercial educational purposes with proper attribution.
          </p>
        </div>
      </section>
    </>
  );
}
