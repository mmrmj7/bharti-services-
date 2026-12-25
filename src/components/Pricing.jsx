import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { PRICING_PLANS } from '../data/siteData';

export default function Pricing({ onBookPackage }) {
  return (
    <section id="pricing" className="bg-[#F4F7FA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E8F5FE] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
            Transparent Pricing
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Simple, Honest AC Service Packages
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Choose the right plan for your cooling unit. Final prices for spare parts or gas
            refilling are always confirmed upfront before work begins.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-3xl p-8 transition-all duration-300 ${
                plan.popular
                  ? 'border-2 border-[#0EA5E9] bg-[#0B1F3A] text-white shadow-2xl shadow-[#0B1F3A]/20 lg:-translate-y-3'
                  : 'border border-[#E2E9F1] bg-white text-[#0B1F3A] shadow-xs hover:-translate-y-1 hover:border-[#0EA5E9]/45 hover:shadow-xl'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] px-4 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-md">
                    <Sparkles className="h-3.5 w-3.5" />
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <h3
                  className={`font-display text-xl font-bold ${
                    plan.popular ? 'text-white' : 'text-[#0B1F3A]'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-1.5 text-sm ${
                    plan.popular ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {plan.subtitle}
                </p>

                <div className="mt-6 flex items-baseline gap-2 border-b pb-6 border-current/10">
                  <span
                    className={`font-display text-4xl font-extrabold tracking-tight sm:text-5xl ${
                      plan.popular ? 'text-[#38BDF8]' : 'text-[#0B1F3A]'
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      plan.popular ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    / {plan.unit}
                  </span>
                </div>
              </div>

              <ul className="mt-6 flex-1 space-y-3.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        plan.popular
                          ? 'bg-[#0EA5E9]/25 text-[#38BDF8]'
                          : 'bg-[#E8F5FE] text-[#0284C7]'
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className={plan.popular ? 'text-slate-200' : 'text-slate-700'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onBookPackage(plan.serviceValue, plan.name)}
                className={`mt-8 w-full cursor-pointer rounded-xl py-3.5 text-sm font-bold transition-all duration-200 ${
                  plan.popular
                    ? 'bg-[#0EA5E9] text-white shadow-lg shadow-[#0EA5E9]/30 hover:bg-[#0284C7]'
                    : 'bg-[#0B1F3A] text-white hover:bg-[#0EA5E9]'
                }`}
              >
                {plan.ctaLabel}
              </button>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          * Indicative pricing placeholders for standard 1–2 Ton split/window AC units. GST or
          spare parts, if required, are quoted separately before approval.
        </p>
      </div>
    </section>
  );
}
