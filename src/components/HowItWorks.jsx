import React from 'react';
import { HOW_IT_WORKS } from '../data/siteData';

export default function HowItWorks() {
  return (
    <section className="bg-white py-20 sm:py-24 bg-cooling-grid">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E8F5FE] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
            How It Works
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Cool Comfort in 4 Simple Steps
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Getting your AC repaired or serviced takes less than a minute to schedule.
          </p>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Desktop connector line */}
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-11 hidden h-0.5 bg-gradient-to-r from-[#E2E9F1] via-[#38BDF8]/60 to-[#E2E9F1] lg:block" />

          {HOW_IT_WORKS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="group relative flex flex-col items-center rounded-2xl border border-[#E2E9F1] bg-white p-6 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0EA5E9]/45 hover:shadow-lg"
              >
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0B1F3A] text-[#38BDF8] shadow-md transition-all duration-300 group-hover:scale-105 group-hover:bg-[#0EA5E9] group-hover:text-white">
                  <Icon className="h-7 w-7" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#0EA5E9] text-xs font-extrabold text-white shadow-xs group-hover:bg-[#0B1F3A]">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
