import React from "react";
import { Leaf, Shield, Globe, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-1">Our Mission</span>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            About AgriBridge Global
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Eliminating intermediaries to deliver transparent, secure, and direct crop trade between local growers and multinational procurement teams.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm text-center">
            <div className="bg-emerald-50 dark:bg-emerald-950 p-4 rounded-xl w-fit mx-auto mb-6">
              <Globe className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">Global Access</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              We bridge geographical gaps, opening cross-border export opportunities for small and mid-sized farming estates.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm text-center">
            <div className="bg-emerald-50 dark:bg-emerald-950 p-4 rounded-xl w-fit mx-auto mb-6">
              <Shield className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">Direct Trade Security</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Every participant undergoes strict verification of corporate files, including GST, licenses, and land records.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm text-center">
            <div className="bg-emerald-50 dark:bg-emerald-950 p-4 rounded-xl w-fit mx-auto mb-6">
              <Leaf className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">Eco-Sustainability</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              We promote climate-conscious farming by prioritizing listing batches from organic and certified sustainable farms.
            </p>
          </div>
        </div>

        {/* Content Block */}
        <div className="bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-sm mb-20 leading-relaxed text-slate-600 dark:text-slate-300">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-6">Empowering Direct Supply Chain Logistics</h2>
          <p className="mb-6">
            AgriBridge Global was founded with a singular vision: to empower farmers by giving them direct access to enterprise-grade pricing and contract stability. Historically, small growers have been isolated from global procurement markets by complex trade regulations and middlemen.
          </p>
          <p>
            By leveraging strict digital identity verification, audit logs, and transparent transaction flows, AgriBridge Global offers corporate buyers a secure catalog of agricultural batches directly from verified origins.
          </p>
        </div>
      </div>
    </div>
  );
}
