"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertTriangle, CheckCircle, Mail, Phone, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.enum(
    ["general", "appointment", "medical", "feedback", "other"],
    { error: "Please select a subject" }
  ),
  message: z.string().min(20, "Message must be at least 20 characters"),
  honeypot: z.string().max(0, "Bot detected"),
});

type FormData = z.infer<typeof schema>;

type Status = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const { contact } = siteConfig;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      // Submit to Formspree — set your endpoint in src/config/site.ts
      // Create a free account at https://formspree.io and paste your form ID there
      const res = await fetch(siteConfig.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          subject: data.subject,
          message: data.message,
        }),
      });

      if (!res.ok) throw new Error("Form submission failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--bg)] text-[var(--fg)] text-sm placeholder:text-[var(--muted-fg)] focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors";

  const errorClass = "text-red-500 text-xs mt-1";

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-teal mb-4 block">
            Get In Touch
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
            Contact &amp; Appointments
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            Reach out with questions, appointment requests, or general inquiries.
          </p>
        </div>
      </section>

      {/* Emergency banner */}
      <div className="bg-red-600 text-white py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3 text-sm">
          <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden />
          <span>{contact.emergencyNote}</span>
        </div>
      </div>

      <section className="py-16 bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="font-heading text-xl font-bold text-[var(--fg)]">
                Clinic Information
              </h2>

              {[
                {
                  icon: <MapPin className="w-5 h-5 text-teal" />,
                  label: "Address",
                  content: contact.address,
                },
                {
                  icon: <Phone className="w-5 h-5 text-teal" />,
                  label: "Phone",
                  content: (
                    <a
                      href={`tel:${contact.phone}`}
                      className="text-teal hover:underline"
                    >
                      {contact.phone}
                    </a>
                  ),
                },
                {
                  icon: <Mail className="w-5 h-5 text-teal" />,
                  label: "Email",
                  content: (
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-teal hover:underline break-all"
                    >
                      {contact.email}
                    </a>
                  ),
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex gap-4 p-4 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)]"
                >
                  <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-[var(--muted-fg)] mb-1">
                      {item.label}
                    </div>
                    <div className="text-sm text-[var(--fg)]">{item.content}</div>
                  </div>
                </div>
              ))}

              {/* Working hours */}
              <div className="p-4 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)]">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-teal" aria-hidden />
                  <span className="text-xs font-bold uppercase tracking-wide text-[var(--muted-fg)]">
                    Working Hours
                  </span>
                </div>
                <table className="w-full text-sm">
                  <tbody>
                    {[
                      { day: "Mon – Fri", hours: contact.workingHours.weekdays },
                      { day: "Saturday", hours: contact.workingHours.saturday },
                      { day: "Sunday", hours: contact.workingHours.sunday },
                    ].map((row) => (
                      <tr key={row.day}>
                        <td className="py-1 text-[var(--muted-fg)]">{row.day}</td>
                        <td className="py-1 text-[var(--fg)] text-right">{row.hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Map placeholder */}
              <div className="rounded-xl border border-[var(--card-border)] overflow-hidden bg-[var(--surface-2,#F1F5F9)] dark:bg-navy-light h-48 flex items-center justify-center">
                {contact.mapEmbedUrl ? (
                  <iframe
                    src={contact.mapEmbedUrl}
                    title="Clinic location map"
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                  />
                ) : (
                  <div className="text-center text-[var(--muted-fg)] text-sm p-6">
                    <MapPin className="w-8 h-8 mx-auto mb-2 opacity-30" aria-hidden />
                    <p>Map embed — paste Google Maps iframe URL in <code>site.ts</code></p>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <h2 className="font-heading text-xl font-bold text-[var(--fg)] mb-6">
                Send a Message
              </h2>

              {status === "success" ? (
                <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-green-200 bg-green-50 dark:border-green-900/40 dark:bg-green-900/10 p-12 text-center">
                  <CheckCircle className="w-12 h-12 text-green-500" aria-hidden />
                  <h3 className="font-heading text-xl font-bold text-[var(--fg)]">
                    Message Sent!
                  </h3>
                  <p className="text-sm text-[var(--muted-fg)]">
                    Thank you for reaching out. We will respond within 1–2 business days.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-2 px-5 py-2.5 rounded-xl bg-teal text-white text-sm font-semibold hover:bg-teal-dark transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-5"
                >
                  {/* Honeypot — hidden from real users */}
                  <input
                    type="text"
                    tabIndex={-1}
                    aria-hidden
                    className="hidden"
                    {...register("honeypot")}
                  />

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-[var(--fg)] mb-1.5"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Your full name"
                        className={inputClass}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        {...register("name")}
                      />
                      {errors.name && (
                        <p id="name-error" className={errorClass} role="alert">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[var(--fg)] mb-1.5"
                      >
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        className={inputClass}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        {...register("email")}
                      />
                      {errors.email && (
                        <p id="email-error" className={errorClass} role="alert">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[var(--fg)] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+977-98XXXXXXXX"
                        className={inputClass}
                        {...register("phone")}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-[var(--fg)] mb-1.5"
                      >
                        Subject <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="subject"
                        className={inputClass}
                        aria-invalid={!!errors.subject}
                        aria-describedby={errors.subject ? "subject-error" : undefined}
                        {...register("subject")}
                        defaultValue=""
                      >
                        <option value="" disabled>Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="appointment">Appointment Request</option>
                        <option value="medical">Medical Question</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.subject && (
                        <p id="subject-error" className={errorClass} role="alert">
                          {errors.subject.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[var(--fg)] mb-1.5"
                    >
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      placeholder="Please describe your inquiry in detail..."
                      className={inputClass}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      {...register("message")}
                    />
                    {errors.message && (
                      <p id="message-error" className={errorClass} role="alert">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 dark:border-red-900/40 dark:bg-red-900/10 px-4 py-3 text-sm text-red-700 dark:text-red-400">
                      <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden />
                      Submission failed. Please try again or email us directly at{" "}
                      <a href={`mailto:${contact.email}`} className="underline">
                        {contact.email}
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full sm:w-auto px-8 py-3 rounded-xl bg-teal text-white font-semibold text-sm hover:bg-teal-dark transition-colors disabled:opacity-60 disabled:pointer-events-none shadow-sm"
                  >
                    {status === "loading" ? "Sending..." : "Send Message"}
                  </button>

                  <p className="text-xs text-[var(--muted-fg)]">
                    Alternatively, email directly:{" "}
                    <a href={`mailto:${contact.email}`} className="text-teal hover:underline">
                      {contact.email}
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
