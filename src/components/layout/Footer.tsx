import Link from "next/link";
import {
  Stethoscope,
  Mail,
  Phone,
  MapPin,
  Clock,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/articles", label: "Articles" },
  { href: "/contact", label: "Contact" },
];

const resourceLinks = [
  { href: "/guidelines", label: "Clinical Guidelines" },
  { href: "/diagnostics", label: "Diagnostic Criteria" },
  { href: "/tools", label: "Health Tools" },
  { href: "/presentations", label: "Presentations" },
];

// Inline social SVGs since lucide v1 removed brand icons
function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-teal/80 transition-colors"
    >
      {children}
    </a>
  );
}

export function Footer() {
  const { doctor, contact, social } = siteConfig;
  const year = new Date().getFullYear();

  const hasSocial = social.facebook || social.twitter || social.linkedin || social.youtube || social.instagram;

  return (
    <footer className="bg-navy text-white/80 pt-16 pb-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Col 1 — Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-teal flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-white" aria-hidden />
              </div>
              <span className="font-heading text-white font-bold text-base">
                {doctor.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/60 mb-5">
              {doctor.credentials} — {doctor.tagline}
            </p>
            {/* Social icons */}
            <div className="flex gap-3 flex-wrap">
              {social.facebook && (
                <SocialIcon href={social.facebook} label="Facebook">
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                </SocialIcon>
              )}
              {social.twitter && (
                <SocialIcon href={social.twitter} label="Twitter / X">
                  <svg width="14" height="14" fill="currentColor" viewBox="0 0 300 300" aria-hidden><path d="M178.57 127.15 290.27 0h-26.46l-97.03 110.38L89.34 0H0l117.13 166.93L0 300.25h26.46l102.4-116.59 81.8 116.59h89.34M36.01 19.54H76.66l187.13 262.13h-40.66" /></svg>
                </SocialIcon>
              )}
              {social.linkedin && (
                <SocialIcon href={social.linkedin} label="LinkedIn">
                  <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24" aria-hidden><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
                </SocialIcon>
              )}
              {social.youtube && (
                <SocialIcon href={social.youtube} label="YouTube">
                  <svg width="16" height="12" fill="currentColor" viewBox="0 0 24 24" aria-hidden><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" /></svg>
                </SocialIcon>
              )}
              {social.instagram && (
                <SocialIcon href={social.instagram} label="Instagram">
                  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                </SocialIcon>
              )}
              {!hasSocial && (
                <span className="text-xs text-white/40 italic">
                  Social links — update in site.ts
                </span>
              )}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h3 className="font-heading text-white font-semibold text-base mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-teal transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Resources */}
          <div>
            <h3 className="font-heading text-white font-semibold text-base mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-teal transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h3 className="font-heading text-white font-semibold text-base mb-4">
              Contact Info
            </h3>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-teal" aria-hidden />
                <span className="text-sm text-white/60">{contact.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone}`}
                  className="flex gap-3 hover:text-teal transition-colors group"
                >
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-teal" aria-hidden />
                  <span className="text-sm text-white/60 group-hover:text-teal">
                    {contact.phone}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex gap-3 hover:text-teal transition-colors group"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-teal" aria-hidden />
                  <span className="text-sm text-white/60 group-hover:text-teal break-all">
                    {contact.email}
                  </span>
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 mt-0.5 shrink-0 text-teal" aria-hidden />
                <div className="text-sm text-white/60">
                  <div>Mon–Fri: {contact.workingHours.weekdays}</div>
                  <div>Sat: {contact.workingHours.saturday}</div>
                  <div>Sun: {contact.workingHours.sunday}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {year} {doctor.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white/70 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white/70 transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
