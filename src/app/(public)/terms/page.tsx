import React from "react";

export default function TermsPage() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-8">
          Terms & Conditions
        </h1>
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm leading-relaxed text-sm text-slate-600 dark:text-slate-400 space-y-6">
          <p>
            Welcome to AgriBridge Global. These terms govern your use of our marketplace, registration process, document audit center, and direct bulk trade platform.
          </p>
          
          <h3 className="font-bold text-slate-900 dark:text-white text-base">1. User Verification & Corporate Identity</h3>
          <p>
            To engage in transactions or contact farm representatives, corporate buyers must upload authentic verification materials (including GST IDs, license files, and registrations). Providing fabricated files leads to immediate profile suspension and potential legal consequences.
          </p>

          <h3 className="font-bold text-slate-900 dark:text-white text-base">2. Contract Obligations & Quality Terms</h3>
          <p>
            Placing a crop procurement order binds the verified buyer to the specified pricing terms, pending grade checking. Farmers must maintain accurate batch quantity specifications to prevent contract disputes.
          </p>

          <h3 className="font-bold text-slate-900 dark:text-white text-base">3. Payment & Escrow Settlement</h3>
          <p>
            Transaction payouts remain held in Escrow and are released only upon successful crop delivery and verification of grade compliance.
          </p>
        </div>
      </div>
    </div>
  );
}
