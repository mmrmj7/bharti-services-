import React, { useState } from 'react';
import { ChevronDown, PhoneCall } from 'lucide-react';
import { FAQS, COMPANY_INFO } from '../data/siteData';

export default function FAQ({ onBookClick }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-[#E8F5FE] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
            Frequently Asked Questions
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Got Questions? We&apos;ve Got Answers
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Everything you need to know about our AC repair, maintenance, pricing, and booking.
          </p>
        </div>

        <div className="mt-12 space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'border-[#0EA5E9]/50 bg-[#F8FBFE] shadow-sm'
                    : 'border-[#E2E9F1] bg-white hover:border-[#0EA5E9]/35'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-bold text-[#0B1F3A] sm:text-[17px]">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                      isOpen
                        ? 'rotate-180 bg-[#0EA5E9] text-white'
                        : 'bg-[#E8F5FE] text-[#0284C7]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom prompt */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E2E9F1] bg-[#0B1F3A] px-6 py-6 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-display text-lg font-bold text-white">Still have a question?</h3>
            <p className="mt-0.5 text-sm text-slate-300">
              Speak directly with our cooling support desk for quick advice or urgent repair.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4 text-[#38BDF8]" />
              {COMPANY_INFO.phoneDisplay}
            </a>
            <button
              onClick={() => onBookClick()}
              className="cursor-pointer rounded-xl bg-[#0EA5E9] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0284C7]"
            >
              Book a Visit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
