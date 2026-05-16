"use client";

import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1200);
  }

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-800/60 text-sm text-white placeholder-slate-500 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all";

  return (
    <section id="contact" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-400 mb-3">
              Get in Touch
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Let&rsquo;s Talk About<br />Your Project
            </h2>
            <p className="text-slate-400 leading-relaxed mb-10">
              Whether you need a full infrastructure rollout or just a consultation, our team is
              ready to help. We&rsquo;ll get back to you within one business day.
            </p>

            <div className="flex flex-col gap-5">
              <InfoItem
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                }
                label="Phone"
                value="+60 3-XXXX XXXX"
              />
              <InfoItem
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                }
                label="General"
                value="info@ietechit.com.my"
              />
              <InfoItem
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                }
                label="Sales"
                value="sales@ie-tech.com.my"
                highlight
              />
              <InfoItem
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                }
                label="Address"
                value="Kuala Lumpur, Malaysia"
              />
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-slate-800/50 rounded-2xl border border-slate-700/60 p-7">
            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                <div className="w-14 h-14 rounded-full bg-teal-500 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white">Message Sent</h3>
                <p className="text-slate-400 text-sm max-w-xs">
                  Thank you for reaching out. Our team will contact you within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-400">Full Name *</label>
                    <input required name="name" placeholder="Ahmad bin Abdullah" value={form.name} onChange={handleChange} className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-400">Company *</label>
                    <input required name="company" placeholder="Your company name" value={form.company} onChange={handleChange} className={inputClass} />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-400">Email *</label>
                    <input required type="email" name="email" placeholder="you@company.com" value={form.email} onChange={handleChange} className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-400">Phone</label>
                    <input type="tel" name="phone" placeholder="+60 12-345 6789" value={form.phone} onChange={handleChange} className={inputClass} />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-400">Service Interested In</label>
                  <select name="service" onChange={handleChange} className={inputClass}>
                    <option value="">Select a service...</option>
                    <option>Network Infrastructure</option>
                    <option>CCTV & Security Systems</option>
                    <option>Building Management Systems</option>
                    <option>System Integration</option>
                    <option>IT Support & Maintenance</option>
                    <option>Data Centre & Server Solutions</option>
                    <option>Other / General Inquiry</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-400">Message *</label>
                  <textarea required name="message" rows={4} placeholder="Tell us about your project or requirements..." value={form.message} onChange={handleChange} className={`${inputClass} resize-none`} />
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-1 w-full py-3.5 rounded-full bg-teal-500 text-slate-950 text-sm font-semibold hover:bg-teal-400 disabled:opacity-60 transition-colors"
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoItem({
  icon, label, value, highlight,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
        {icon}
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">{label}</span>
        <span className={`text-sm font-medium ${highlight ? "text-teal-400" : "text-slate-200"}`}>{value}</span>
      </div>
    </div>
  );
}
