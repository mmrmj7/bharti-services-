import React, { useEffect } from 'react';
import { X, CheckCircle2, Clock, ShieldCheck, CalendarCheck, PhoneCall } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export default function ServiceModal({ service, onClose, onBookService }) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [service, onClose]);

  if (!service) return null;

  const Icon = service.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061428]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={service.title}
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-xl overflow-hidden rounded-3xl border border-[#E2E9F1] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between bg-[#0B1F3A] px-6 py-6 text-white">
          <div className="flex items-center gap-4">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#0EA5E9]/25 text-[#38BDF8]">
              <Icon className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#7DD3FC]">
                Service Details
              </span>
              <h2 className="font-display text-2xl font-extrabold text-white">{service.title}</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close service details"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {service.shortDescription}
          </p>

          <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl border border-[#E2E9F1] bg-[#F4F7FA] p-4 text-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Starting At
              </p>
              <p className="mt-0.5 font-display text-base font-extrabold text-[#0B1F3A]">
                {service.startingPrice}
              </p>
            </div>
            <div className="border-x border-slate-200 px-2">
              <p className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                <Clock className="h-3 w-3 text-[#0EA5E9]" /> Duration
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#0B1F3A] sm:text-sm">
                {service.duration}
              </p>
            </div>
            <div>
              <p className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                <ShieldCheck className="h-3 w-3 text-[#0EA5E9]" /> Warranty
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#0B1F3A]">Included</p>
            </div>
          </div>

          <h3 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-[#0B1F3A]">
            What&apos;s Included
          </h3>
          <ul className="mt-3 space-y-2.5">
            {service.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0EA5E9]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-xl bg-[#E8F5FE] px-4 py-2.5 text-xs font-semibold text-[#0284C7]">
            {service.warranty} &bull; Free inspection estimate approval before repair
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => {
                onClose();
                onBookService(service.title);
              }}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0EA5E9] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-[#0EA5E9]/25 transition hover:bg-[#0284C7]"
            >
              <CalendarCheck className="h-4 w-4" />
              Book {service.title}
            </button>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D5E0EC] px-5 py-3.5 text-sm font-bold text-[#0B1F3A] transition hover:bg-slate-50"
            >
              <PhoneCall className="h-4 w-4 text-[#0EA5E9]" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
