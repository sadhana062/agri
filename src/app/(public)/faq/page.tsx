import React from "react";

export default function FAQPage() {
  const faqs = [
    {
      q: "Who is eligible to purchase agricultural batches on AgriBridge Global?",
      a: "Only verified corporate buyers, logistics firms, or food processing companies can place bulk orders or contact farmers. This verification requires uploading active business registration, GST certificate, and import-export licenses.",
    },
    {
      q: "How does the document verification system work?",
      a: "Upon creating a buyer account, users submit documents to our Verification Center. Admin auditors review these files against official registries. Once approved, the account is activated and gains a 'Verified' badge.",
    },
    {
      q: "What payment systems are supported?",
      a: "The platform supports Bank Wire Transfers, Escrow-backed Letters of Credit, and Corporate Credit Cards. All payments are securely escrowed and are released to farmers only upon harvest check and quality compliance approval.",
    },
    {
      q: "How is logistics and shipping managed?",
      a: "Shipping terms are negotiable under the contract. Most transactions use FOB (Free On Board) or CIF (Cost, Insurance, and Freight) standards. Buying companies can coordinate directly with farmers via the messaging center.",
    },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-1">Frequently Asked Questions</span>
          <h1 className="font-display text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            FAQ & Support Center
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Common questions regarding company verification, payment methods, shipping standards, and account management.
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm">
              <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-3 flex gap-2">
                <span className="text-emerald-600 font-extrabold">Q:</span> {faq.q}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed pl-6 border-l border-slate-100 dark:border-slate-800">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
