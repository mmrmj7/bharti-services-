import React from 'react';
import {
  ShieldCheck,
  Clock,
  BadgeIndianRupee,
  ArrowRight,
  CalendarCheck,
  PhoneCall,
  Star,
} from 'lucide-react';
import { COMPANY_INFO, MEDIA_URLS } from '../data/siteData';

const TRUST_BADGES = [
  { icon: ShieldCheck, label: 'Experienced Technicians', sub: 'Certified & Verified' },
  { icon: Clock, label: 'Fast Service', sub: 'Same-Day Dispatch' },
  { icon: BadgeIndianRupee, label: 'Affordable Pricing', sub: 'Upfront Estimates' },
];

export default function Hero({ onBookClick }) {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#061428] pb-16 pt-28 sm:pt-32 lg:pb-24"
    >
      {/* Background image with layered navy gradient */}
      <div className="absolute inset-0">
        <img
          src={MEDIA_URLS.hero}
          alt="Certified Bharti Services technician servicing a modern air conditioner"
          className="h-full w-full object-cover object-center opacity-50"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061428] via-[#0B1F3A]/92 to-[#0B1F3A]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061428] via-transparent to-[#061428]/55" />
        {/* Subtle sky blue atmospheric glow */}
        <div className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-[#0EA5E9]/20 blur-[120px]" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-[110px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Eyebrow pill */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0EA5E9]/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#7DD3FC] backdrop-blur-sm sm:text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#38BDF8]" />
            <span>{COMPANY_INFO.name} &bull; 24/7 Emergency AC Support</span>
          </div>

          {/* Main Heading */}
          <h1
            className="animate-fade-in-up mt-6 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '80ms' }}
          >
            Stay Cool with Expert{' '}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#7DD3FC] bg-clip-text text-transparent">
              AC Repair Services
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="animate-fade-in-up mt-5 max-w-xl text-base leading-relaxed text-slate-200/95 sm:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            Fast, reliable, and affordable air conditioning repair, deep foam-jet cleaning,
            gas refilling, and commercial HVAC maintenance — delivered to your doorstep by
            trusted technicians.
          </p>

          {/* CTA Buttons */}
          <div
            className="animate-fade-in-up mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            style={{ animationDelay: '240ms' }}
          >
            <button
              onClick={() => onBookClick()}
              className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#0EA5E9] px-7 py-4 text-base font-bold text-white shadow-lg shadow-[#0EA5E9]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0284C7] hover:shadow-xl hover:shadow-[#0EA5E9]/40 active:translate-y-0"
            >
              <CalendarCheck className="h-5 w-5" />
              Book a Repair
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur-md transition-all duration-200 hover:border-[#38BDF8]/60 hover:bg-white/15"
            >
              Explore Services
            </a>
          </div>

          {/* Direct Phone + Rating bar */}
          <div
            className="animate-fade-in-up mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-200"
            style={{ animationDelay: '300ms' }}
          >
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-[#38BDF8]"
            >
              <PhoneCall className="h-4 w-4 text-[#38BDF8]" />
              Call Now: {COMPANY_INFO.phoneDisplay}
            </a>
            <div className="inline-flex items-center gap-1.5">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                ))}
              </div>
              <span className="font-medium text-slate-200">4.9/5 from 5,000+ Customers</span>
            </div>
          </div>

          {/* Trust Badges */}
          <div
            className="animate-fade-in-up mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-3"
            style={{ animationDelay: '360ms' }}
          >
            {TRUST_BADGES.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/8 px-4 py-3.5 backdrop-blur-md transition duration-200 hover:border-[#38BDF8]/40 hover:bg-white/12"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0EA5E9]/20 text-[#38BDF8]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{label}</p>
                  <p className="text-xs text-slate-300">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
