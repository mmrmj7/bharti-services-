import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/siteData';

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="bg-[#F4F7FA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E8F5FE] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
            Our Services
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Complete Air Conditioning &amp; HVAC Solutions
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            From quick residential AC repairs to large commercial HVAC contracts, Bharti Services
            keeps every space cool, clean, and energy efficient.
          </p>
        </div>

        {/* 8 Service Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.id}
                className="group flex flex-col rounded-2xl border border-[#E2E9F1] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0EA5E9]/45 hover:shadow-xl hover:shadow-[#0B1F3A]/8"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-[#E8F5FE] text-[#0284C7] transition-colors duration-300 group-hover:bg-[#0EA5E9] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-[#0B1F3A]">
                    From {service.startingPrice}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#0B1F3A] transition-colors group-hover:text-[#0284C7]">
                  {service.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.shortDescription}
                </p>

                <button
                  onClick={() => onSelectService(service)}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-[#0284C7] transition-colors hover:text-[#0B1F3A]"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
