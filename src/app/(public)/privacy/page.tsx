import React from "react";

export default function PrivacyPage() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-8">
          Privacy Policy
        </h1>
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm leading-relaxed text-sm text-slate-600 dark:text-slate-400 space-y-6">
          <p>
            At AgriBridge Global, protecting your corporate credentials and transaction logs is a core design standard.
          </p>

          <h3 className="font-bold text-slate-900 dark:text-white text-base">1. Document Security</h3>
          <p>
            Uploaded verification credentials (including GST, registrations, and license files) are stored securely using encryption. They are accessed exclusively by authorized administrators for compliance audits and are never shared with external advertisers.
          </p>

          <h3 className="font-bold text-slate-900 dark:text-white text-base">2. Transaction Logging</h3>
          <p>
            We record metadata of bulk orders, wishlist choices, and payment releases to generate administrative audit trails, preventing market fraud and ensuring compliance tracking.
          </p>

          <h3 className="font-bold text-slate-900 dark:text-white text-base">3. Account Audits</h3>
          <p>
            Audit logging records the IP addresses and action logs of dashboard logins and configuration changes to defend our marketplace against security threats.
          </p>
        </div>
      </div>
    </div>
  );
}
