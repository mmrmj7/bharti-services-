import React from 'react';
import {
  PhoneCall,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  CalendarCheck,
} from 'lucide-react';
import Logo from './Logo';
import { COMPANY_INFO, NAV_LINKS, SERVICES } from '../data/siteData';

export default function Footer({ onBookClick, onSelectService }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#061428] text-slate-300">
      {/* Top CTA Ribbon */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-10 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <div>
            <h3 className="font-display text-2xl font-extrabold text-white">
              Need Urgent AC Repair Today?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Our certified technicians are ready for same-day doorstep service across your area.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4 text-[#38BDF8]" />
              {COMPANY_INFO.phoneDisplay}
            </a>
            <button
              onClick={() => onBookClick()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0EA5E9] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#0EA5E9]/25 transition hover:bg-[#0284C7]"
            >
              <CalendarCheck className="h-4 w-4" />
              Book a Service
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo variant="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Your trusted partner for expert AC repair, installation, foam-jet deep cleaning,
              gas refilling, and commercial HVAC maintenance — fast, honest, and affordable.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-2.5">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Linkedin, label: 'LinkedIn' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#contact"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-[#0EA5E9] hover:bg-[#0EA5E9] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition hover:text-[#38BDF8]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => onSelectService(service)}
                    className="cursor-pointer text-left text-slate-400 transition hover:text-[#38BDF8]"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Info
            </h4>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="flex items-start gap-3 text-slate-300 transition hover:text-[#38BDF8]"
                >
                  <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span className="font-semibold">{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-start gap-3 text-slate-400 transition hover:text-[#38BDF8]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{COMPANY_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            &copy; {year} <span className="font-semibold text-slate-300">{COMPANY_INFO.name}</span>.
            All rights reserved.
          </p>
          <p>Professional AC Repair, Installation &amp; HVAC Maintenance</p>
        </div>
      </div>
    </footer>
  );
}
