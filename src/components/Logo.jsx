import React from 'react';
import { Snowflake } from 'lucide-react';

export default function Logo({ variant = 'light' }) {
  const isDarkBg = variant === 'dark';

  return (
    <a
      href="#home"
      className="group inline-flex items-center gap-2.5 focus:outline-none"
      aria-label="Bharti Services Home"
    >
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] shadow-md shadow-[#0EA5E9]/25 transition-transform duration-300 group-hover:scale-105">
        <Snowflake className="h-5 w-5 text-white transition-transform duration-500 group-hover:rotate-45" strokeWidth={2.2} />
        <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#38BDF8]" />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight transition-colors ${
            isDarkBg ? 'text-white' : 'text-[#0B1F3A]'
          }`}
        >
          Bharti <span className="text-[#0EA5E9]">Services</span>
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
            isDarkBg ? 'text-sky-200/80' : 'text-slate-500'
          }`}
        >
          AC &amp; HVAC Experts
        </span>
      </div>
    </a>
  );
}
