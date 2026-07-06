import React from "react";
import Link from "next/link";
import { Check, ShieldCheck, Ship, FileText } from "lucide-react";

export default function BuyersPage() {
  const steps = [
    { title: "Register Corporate Profile", desc: "Define company credentials and point-of-contact details." },
    { title: "Upload Verification Proofs", desc: "Submit your corporate registration, GST certificates, and Import-Export License files." },
    { title: "Secure Verified Seller Access", desc: "Our administrative team audits files to approve verified purchasing privileges." },
    { title: "Procure Bulk Crop Batches", desc: "Browse crop listings, issue purchase orders, and track deliveries using audit logs." },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-1">Corporate Procurement</span>
          <h1 className="font-display text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Bulk Procurement for Enterprises
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Verify your organization credentials to procure crop batches directly from audited agricultural growers with transparent audit trails.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {steps.map((s, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex gap-4">
              <div className="bg-teal-50 dark:bg-teal-950 p-2.5 rounded-xl h-fit">
                <Check className="h-5 w-5 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{s.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Panel */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4">Start Enterprise Sourcing</h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            Verify your corporate status today to access direct crop sourcing and payment security.
          </p>
          <Link
            href="/auth/register?role=COMPANY_BUYER"
            className="inline-flex items-center justify-center px-6 py-3 bg-emerald-600 hover:bg-emerald-700 font-bold rounded-xl transition-colors shadow-md"
          >
            Register Corporate Buyer Account
          </Link>
        </div>
      </div>
    </div>
  );
}
