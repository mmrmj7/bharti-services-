import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';

export default function Testimonials() {
  return (
    <section className="bg-[#F4F7FA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E8F5FE] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
            Customer Testimonials
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Trusted by Thousands of Cool &amp; Happy Homes
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Real feedback from homeowners and businesses served by Bharti Services.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((review) => {
            const initials = review.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2);
            return (
              <article
                key={review.id}
                className="flex flex-col rounded-2xl border border-[#E2E9F1] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0EA5E9]/40 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(review.rating)].map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-[#0EA5E9]/25" />
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                  &ldquo;{review.feedback}&rdquo;
                </p>

                <div className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0B1F3A] to-[#0EA5E9] font-display text-sm font-bold text-white">
                    {initials}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0B1F3A]">{review.name}</h3>
                    <p className="text-xs text-slate-500">
                      {review.role} &bull; <span className="text-[#0284C7]">{review.service}</span>
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
