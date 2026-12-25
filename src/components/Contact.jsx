import React, { useState } from 'react';
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Navigation,
  AlertCircle,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/siteData';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  serviceType: '',
  message: '',
};

export default function Contact({ onShowToast }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const validate = (values) => {
    const errs = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      errs.name = 'Please enter your full name.';
    }
    if (!values.email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    const digits = values.phone.replace(/\D/g, '');
    if (!digits) {
      errs.phone = 'Please enter your phone number.';
    } else if (digits.length < 10) {
      errs.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!values.serviceType) {
      errs.serviceType = 'Please select a service type.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      errs.message = 'Please describe your requirement (at least 10 characters).';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const refId = `INQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmitted({ ...form, refId });
    setForm(INITIAL_FORM);
    setErrors({});
    onShowToast(
      'Inquiry Sent Successfully!',
      `Reference ${refId}: Our team will contact you shortly on ${form.phone}.`
    );
  };

  return (
    <section id="contact" className="bg-[#F4F7FA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E8F5FE] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
            Contact Us
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Get in Touch with Bharti Services
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Need fast AC repair, a maintenance quote, or commercial HVAC assistance? Send us a
            message or call us directly.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Contact Info & Map Placeholder */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#E2E9F1] bg-white p-7 shadow-xs">
              <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                Direct Contact Details
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Available daily for scheduled visits and 24/7 emergency AC breakdowns.
              </p>

              <div className="mt-6 space-y-5">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="group flex items-start gap-4 rounded-2xl p-3 -mx-3 transition hover:bg-[#F4F7FA]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F5FE] text-[#0284C7] transition group-hover:bg-[#0EA5E9] group-hover:text-white">
                    <PhoneCall className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Phone / Emergency Line
                    </p>
                    <p className="mt-0.5 text-base font-bold text-[#0B1F3A] group-hover:text-[#0284C7]">
                      {COMPANY_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="group flex items-start gap-4 rounded-2xl p-3 -mx-3 transition hover:bg-[#F4F7FA]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F5FE] text-[#0284C7] transition group-hover:bg-[#0EA5E9] group-hover:text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email Address
                    </p>
                    <p className="mt-0.5 text-base font-bold text-[#0B1F3A] group-hover:text-[#0284C7]">
                      {COMPANY_INFO.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 px-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F5FE] text-[#0284C7]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Business Address
                    </p>
                    <p className="mt-0.5 text-sm font-medium leading-relaxed text-[#0B1F3A]">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 px-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F5FE] text-[#0284C7]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Working Hours
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#0B1F3A]">
                      {COMPANY_INFO.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive-style Google Maps Placeholder */}
            <div className="relative overflow-hidden rounded-3xl border border-[#E2E9F1] bg-[#DCEAF6] shadow-xs">
              {/* Stylized vector road map background */}
              <svg
                viewBox="0 0 400 220"
                className="h-56 w-full object-cover"
                aria-hidden="true"
              >
                <rect width="400" height="220" fill="#E6F0F8" />
                <path d="M0 60 Q120 40 220 90 T400 75" stroke="#FFFFFF" strokeWidth="14" fill="none" />
                <path d="M80 0 L130 220" stroke="#FFFFFF" strokeWidth="12" fill="none" />
                <path d="M265 0 L240 220" stroke="#FFFFFF" strokeWidth="10" fill="none" />
                <path d="M0 165 Q200 140 400 185" stroke="#FFFFFF" strokeWidth="9" fill="none" />
                <path d="M0 60 Q120 40 220 90 T400 75" stroke="#CFE0F0" strokeWidth="2" strokeDasharray="6 6" fill="none" />
                <rect x="148" y="102" width="76" height="40" rx="6" fill="#CBE4F5" />
                <rect x="20" y="95" width="52" height="50" rx="6" fill="#D5E9D8" />
                <rect x="285" y="105" width="88" height="48" rx="6" fill="#D5E9D8" />
              </svg>

              {/* Map pin overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B1F3A]/8 p-4">
                <div className="relative flex flex-col items-center">
                  <span className="animate-ping absolute top-1 h-10 w-10 rounded-full bg-[#0EA5E9]/40" />
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-[#0B1F3A] text-[#38BDF8] shadow-lg">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="mt-2 rounded-xl border border-[#E2E9F1] bg-white/95 px-4 py-2 text-center shadow-md backdrop-blur-xs">
                    <p className="font-display text-xs font-extrabold text-[#0B1F3A]">
                      {COMPANY_INFO.name} (Map Placeholder)
                    </p>
                    <p className="text-[11px] text-slate-600">Vaishali Nagar, Jaipur</p>
                  </div>
                </div>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  COMPANY_INFO.address
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl bg-[#0B1F3A] px-3.5 py-2 text-xs font-bold text-white shadow-md transition hover:bg-[#0EA5E9]"
              >
                <Navigation className="h-3.5 w-3.5" />
                Open in Google Maps
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-[#E2E9F1] bg-white p-7 shadow-xs sm:p-9">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-extrabold text-[#0B1F3A]">
                    Thank You, {submitted.name}!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-600 sm:text-base">
                    Your inquiry regarding <strong>{submitted.serviceType}</strong> has been
                    received. Our Bharti Services coordinator will reach out on{' '}
                    <strong>{submitted.phone}</strong> shortly.
                  </p>
                  <div className="mt-6 rounded-2xl border border-[#E2E9F1] bg-[#F4F7FA] px-6 py-4 text-sm">
                    <span className="text-slate-500">Reference ID: </span>
                    <span className="font-mono font-bold text-[#0284C7]">{submitted.refId}</span>
                  </div>
                  <button
                    onClick={() => setSubmitted(null)}
                    className="mt-7 cursor-pointer rounded-xl bg-[#0B1F3A] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0EA5E9]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                      Send Us a Message
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Fill out the form below and we&apos;ll respond within 30 minutes during
                      business hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g., Rahul Sharma"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-[#0B1F3A] outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                          errors.name
                            ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-200'
                            : 'border-[#D5E0EC] bg-[#F8FBFE] focus:border-[#0EA5E9] focus:bg-white focus:ring-[#0EA5E9]/20'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-[#0B1F3A] outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                          errors.email
                            ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-200'
                            : 'border-[#D5E0EC] bg-[#F8FBFE] focus:border-[#0EA5E9] focus:bg-white focus:ring-[#0EA5E9]/20'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-[#0B1F3A] outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                          errors.phone
                            ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-200'
                            : 'border-[#D5E0EC] bg-[#F8FBFE] focus:border-[#0EA5E9] focus:bg-white focus:ring-[#0EA5E9]/20'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Service Type */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="mb-1.5 block text-sm font-semibold text-[#0B1F3A]"
                      >
                        Service Type <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="contact-service"
                        name="serviceType"
                        value={form.serviceType}
                        onChange={handleChange}
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-[#0B1F3A] outline-none transition focus:ring-2 ${
                          errors.serviceType
                            ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-200'
                            : 'border-[#D5E0EC] bg-[#F8FBFE] focus:border-[#0EA5E9] focus:bg-white focus:ring-[#0EA5E9]/20'
                        }`}
                      >
                        <option value="">Select a service...</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                      {errors.serviceType && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.serviceType}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-semibold text-[#0B1F3A]"
                    >
                      Message <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your AC brand, cooling issue, or preferred visit time..."
                      className={`w-full resize-none rounded-xl border px-4 py-3 text-sm text-[#0B1F3A] outline-none transition placeholder:text-slate-400 focus:ring-2 ${
                        errors.message
                          ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-200'
                          : 'border-[#D5E0EC] bg-[#F8FBFE] focus:border-[#0EA5E9] focus:bg-white focus:ring-[#0EA5E9]/20'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0EA5E9] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#0EA5E9]/25 transition-all hover:-translate-y-0.5 hover:bg-[#0284C7] hover:shadow-xl sm:w-auto sm:px-8"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
