"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-1">Get In Touch</span>
          <h1 className="font-display text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Contact AgriBridge Global
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Have questions about document audits, custom listings, or bulk procurement solutions? Reach out to our team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Details Column */}
          <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between h-fit gap-12">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-950/35 via-transparent to-transparent"></div>
            
            <div className="relative z-10">
              <h3 className="font-display text-2xl font-bold mb-3">Sourcing Support</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Connect with our corporate audit desk or farmer onboarding specialists.
              </p>
            </div>

            <div className="space-y-6 relative z-10 text-sm">
              <div className="flex gap-4">
                <Mail className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-300">General Support</h4>
                  <p className="text-slate-400">trade@agribridgeglobal.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-300">Procurement Desk</h4>
                  <p className="text-slate-400">+1 (800) 555-AGRI</p>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-300">Global Headquarters</h4>
                  <p className="text-slate-400">One Agri Plaza, San Francisco, CA</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-sm md:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Work Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                ></textarea>
              </div>

              {success && (
                <div className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-100 p-4 rounded-xl flex gap-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                  <span>Message sent successfully! Our procurement desk will respond within 4 hours.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md transition-colors"
              >
                Send Message
                <Send className="ml-2 h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
