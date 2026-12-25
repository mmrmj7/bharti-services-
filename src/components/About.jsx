import React from 'react';
import { CheckCircle2, Award, PhoneCall } from 'lucide-react';
import { COMPANY_INFO, STATS, MEDIA_URLS } from '../data/siteData';

const HIGHLIGHTS = [
  'Certified technicians trained across all leading AC brands',
  'Transparent upfront pricing with written repair warranties',
  'Spill-proof foam-jet cleaning & genuine OEM spare parts',
  'Dedicated residential, office, and commercial HVAC expertise',
];

export default function About({ onBookClick }) {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image Column */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-[#E2E9F1] bg-[#F4F7FA] shadow-2xl shadow-[#0B1F3A]/10">
              <img
                src={MEDIA_URLS.about}
                alt="Experienced AC repair technician from Bharti Services"
                className="h-[380px] w-full object-cover object-center sm:h-[460px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/50 via-transparent to-transparent" />
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-[#E2E9F1] bg-white p-4 shadow-xl shadow-[#0B1F3A]/12 sm:right-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#38BDF8]">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold leading-none text-[#0B1F3A]">
                  10+ Years
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">Trusted AC Excellence</p>
              </div>
            </div>

            {/* Decorative accent block */}
            <div className="pointer-events-none -z-10 absolute -left-5 -top-5 h-32 w-32 rounded-3xl bg-[#E8F5FE]" />
          </div>

          {/* Text Column */}
          <div>
            <span className="inline-block rounded-full bg-[#E8F5FE] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              About {COMPANY_INFO.name}
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              Dependable Cooling Comfort Built on Integrity &amp; Craft
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              For over a decade, <strong className="text-[#0B1F3A]">{COMPANY_INFO.name}</strong> has
              been helping families and businesses beat the summer heat with swift diagnostics,
              honest advice, and long-lasting AC repairs.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Whether you need a routine pre-summer tune-up, leak-free gas refilling, or emergency
              commercial HVAC restoration, our uniformed technicians arrive on time with professional
              tools and leave your space spotless.
            </p>

            {/* Quality Highlights */}
            <ul className="mt-6 space-y-3">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#0B1F3A] sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0EA5E9]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Statistics Strip */}
            <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-[#E2E9F1] bg-[#F4F7FA] p-5">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <p className="font-display text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-600 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onBookClick()}
                className="cursor-pointer rounded-xl bg-[#0B1F3A] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#112D52] hover:shadow-lg"
              >
                Schedule a Technician
              </button>
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0284C7] transition hover:text-[#0B1F3A]"
              >
                <PhoneCall className="h-4 w-4" />
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
