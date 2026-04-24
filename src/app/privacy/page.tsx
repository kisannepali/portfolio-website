import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold text-white">Privacy Policy</h1>
        </div>
      </section>
      <section className="py-16 bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg max-w-none">
          <p className="text-[var(--muted-fg)]">Last updated: April 2026</p>
          <h2>1. Information We Collect</h2>
          <p className="text-[var(--muted-fg)]">
            This website collects information you voluntarily provide through the contact form, including your name, email address, phone number, and message content.
          </p>
          <h2>2. How We Use Your Information</h2>
          <p className="text-[var(--muted-fg)]">
            Information submitted through the contact form is used solely to respond to your inquiry. We do not sell, share, or distribute your personal information to third parties.
          </p>
          <h2>3. Cookies</h2>
          <p className="text-[var(--muted-fg)]">
            This website uses only essential cookies (e.g., theme preference). No tracking or advertising cookies are used.
          </p>
          <h2>4. Third-Party Services</h2>
          <p className="text-[var(--muted-fg)]">
            Contact form submissions are processed by Formspree (formspree.io). Please refer to Formspree&apos;s privacy policy for their data handling practices.
          </p>
          <h2>5. Contact</h2>
          <p className="text-[var(--muted-fg)]">
            For privacy-related queries, please use the contact form on this website.
          </p>
        </div>
      </section>
    </>
  );
}
