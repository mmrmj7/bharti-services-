import React from 'react';
import { WHY_CHOOSE_US } from '../data/siteData';

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#0B1F3A] py-20 text-white sm:py-24">
      {/* Subtle atmospheric glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-[#0EA5E9]/15 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#38BDF8]/30 bg-[#0EA5E9]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#7DD3FC]">
            Why Choose Us
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Why Homeowners &amp; Businesses Trust Bharti Services
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            We combine technical precision with honest customer care so every service visit feels
            effortless and reliable.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#38BDF8]/45 hover:bg-white/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0EA5E9]/20 text-[#38BDF8] transition-colors duration-300 group-hover:bg-[#0EA5E9] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
