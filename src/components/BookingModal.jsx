import React, { useState, useEffect } from 'react';
import {
  X,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  PhoneCall,
  CalendarCheck,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES, TIME_SLOTS, AC_TYPES } from '../data/siteData';

const todayISO = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export default function BookingModal({
  isOpen,
  initialService = '',
  initialPackage = '',
  onClose,
  onBookingConfirmed,
}) {
  const [form, setForm] = useState({
    service: '',
    packageName: '',
    acType: AC_TYPES[0],
    date: todayISO(),
    timeSlot: TIME_SLOTS[1],
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setConfirmation(null);
      setErrors({});
      setForm((prev) => ({
        ...prev,
        service: initialService || prev.service || SERVICES[1].title,
        packageName: initialPackage || '',
        date: todayISO(),
      }));
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialService, initialPackage]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.service) errs.service = 'Please choose a service.';
    if (!form.date) errs.date = 'Please select a preferred date.';
    if (!form.timeSlot) errs.timeSlot = 'Please pick a time slot.';
    if (!form.name.trim() || form.name.trim().length < 2) {
      errs.name = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      errs.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Enter a valid email address.';
    }
    if (!form.address.trim() || form.address.trim().length < 6) {
      errs.address = 'Please enter your service address.';
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const bookingId = `BS-${Math.floor(10000 + Math.random() * 89999)}`;
    const payload = { ...form, bookingId };
    setConfirmation(payload);
    onBookingConfirmed(payload);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#061428]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Book an AC Service"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative my-6 w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E2E9F1] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-[#0B1F3A] px-6 py-5 text-white sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0EA5E9] text-white">
              <CalendarCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold sm:text-xl">Book a Service</h2>
              <p className="text-xs text-sky-200/90">
                {form.packageName
                  ? `Selected Plan: ${form.packageName}`
                  : `${COMPANY_INFO.name} • Same-day doorstep service`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close booking form"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[78vh] overflow-y-auto p-6 sm:p-8">
          {confirmation ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold text-[#0B1F3A]">
                Booking Request Confirmed!
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Thank you, <strong>{confirmation.name}</strong>. Our technician dispatch team will
                call you shortly on <strong>{confirmation.phone}</strong> to confirm arrival.
              </p>

              <div className="mt-6 rounded-2xl border border-[#E2E9F1] bg-[#F4F7FA] p-5 text-left text-sm">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <span className="font-semibold text-slate-500">Booking Reference</span>
                  <span className="font-mono text-base font-extrabold text-[#0284C7]">
                    {confirmation.bookingId}
                  </span>
                </div>
                <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">Service</dt>
                    <dd className="font-bold text-[#0B1F3A]">
                      {confirmation.packageName || confirmation.service}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">AC Type</dt>
                    <dd className="font-bold text-[#0B1F3A]">{confirmation.acType}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">Date</dt>
                    <dd className="font-bold text-[#0B1F3A]">{confirmation.date}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">Time Slot</dt>
                    <dd className="font-bold text-[#0B1F3A]">{confirmation.timeSlot}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold text-slate-500">Address</dt>
                    <dd className="font-medium text-[#0B1F3A]">{confirmation.address}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D5E0EC] px-5 py-3 text-sm font-bold text-[#0B1F3A] transition hover:bg-slate-50"
                >
                  <PhoneCall className="h-4 w-4 text-[#0EA5E9]" />
                  Need Urgent Help? {COMPANY_INFO.phoneDisplay}
                </a>
                <button
                  onClick={onClose}
                  className="cursor-pointer rounded-xl bg-[#0EA5E9] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#0284C7]"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Service & AC Type */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Select Service <span className="text-rose-500">*</span>
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#D5E0EC] bg-[#F8FBFE] px-4 py-3 text-sm text-[#0B1F3A] outline-none focus:border-[#0EA5E9] focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/20"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                    AC Unit Type
                  </label>
                  <select
                    name="acType"
                    value={form.acType}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#D5E0EC] bg-[#F8FBFE] px-4 py-3 text-sm text-[#0B1F3A] outline-none focus:border-[#0EA5E9] focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/20"
                  >
                    {AC_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date Picker */}
              <div>
                <label
                  htmlFor="booking-date"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#0EA5E9]" />
                  Preferred Visit Date <span className="text-rose-500">*</span>
                </label>
                <input
                  id="booking-date"
                  type="date"
                  name="date"
                  min={todayISO()}
                  value={form.date}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#D5E0EC] bg-[#F8FBFE] px-4 py-3 text-sm text-[#0B1F3A] outline-none focus:border-[#0EA5E9] focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/20"
                />
                {errors.date && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.date}
                  </p>
                )}
              </div>

              {/* Time Slot Pills */}
              <div>
                <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                  <Clock className="h-3.5 w-3.5 text-[#0EA5E9]" />
                  Preferred Time Slot <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {TIME_SLOTS.map((slot) => {
                    const selected = form.timeSlot === slot;
                    return (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => {
                          setForm((prev) => ({ ...prev, timeSlot: slot }));
                          if (errors.timeSlot) {
                            setErrors((prev) => ({ ...prev, timeSlot: undefined }));
                          }
                        }}
                        className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                          selected
                            ? 'border-[#0EA5E9] bg-[#0EA5E9] text-white shadow-sm'
                            : 'border-[#D5E0EC] bg-[#F8FBFE] text-slate-700 hover:border-[#0EA5E9]/60 hover:bg-[#E8F5FE]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Customer Details */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`w-full rounded-xl border px-4 py-3 text-sm text-[#0B1F3A] outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                        : 'border-[#D5E0EC] bg-[#F8FBFE] focus:border-[#0EA5E9] focus:bg-white focus:ring-[#0EA5E9]/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g., 9636788540"
                    className={`w-full rounded-xl border px-4 py-3 text-sm text-[#0B1F3A] outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                        : 'border-[#D5E0EC] bg-[#F8FBFE] focus:border-[#0EA5E9] focus:bg-white focus:ring-[#0EA5E9]/20'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#D5E0EC] bg-[#F8FBFE] px-4 py-3 text-sm text-[#0B1F3A] outline-none focus:border-[#0EA5E9] focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/20"
                  />
                  {errors.email && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Service Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="House / Flat No., Area, Landmark"
                    className={`w-full rounded-xl border px-4 py-3 text-sm text-[#0B1F3A] outline-none focus:ring-2 ${
                      errors.address
                        ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                        : 'border-[#D5E0EC] bg-[#F8FBFE] focus:border-[#0EA5E9] focus:bg-white focus:ring-[#0EA5E9]/20'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.address}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Issue / Notes (Optional)
                </label>
                <textarea
                  name="notes"
                  rows={2}
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="e.g., Not cooling well, water dripping, AC brand name..."
                  className="w-full resize-none rounded-xl border border-[#D5E0EC] bg-[#F8FBFE] px-4 py-3 text-sm text-[#0B1F3A] outline-none focus:border-[#0EA5E9] focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/20"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500">
                  Pay after inspection. Free rescheduling anytime.
                </p>
                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-[#0EA5E9] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0EA5E9]/25 transition hover:bg-[#0284C7]"
                >
                  Confirm Booking Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
