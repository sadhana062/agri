import React from "react";
import { UserCheck, ShieldCheck, FileCheck, CheckCircle2 } from "lucide-react";

export default function HowItWorksPage() {
  const workflowSteps = [
    {
      icon: <UserCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
      title: "1. Strict Registration",
      desc: "Farmers register details about their farms. Buying companies submit business registrations, tax files (GST), and Import-Export credentials.",
    },
    {
      icon: <FileCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
      title: "2. Rigorous Document Auditing",
      desc: "Our admin team inspects uploaded corporate documents. Only verified buyers can view grower contact information or place bulk purchase orders.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
      title: "3. Direct Crop Procurement",
      desc: "Verified companies place orders directly. Crops are deducted from live farmer inventory, creating a transparent, immutable contract trail.",
    },
    {
      icon: <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />,
      title: "4. Secure Payment Escrow",
      desc: "Transactions are tracked on the platform. Payouts are finalized securely once the crop batch is delivered and checked for quality compliance.",
    },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-1">Trade Architecture</span>
          <h1 className="font-display text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            How AgriBridge Global Works
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            A secure digital framework ensuring safety, compliance, and direct trade verification at every point.
          </p>
        </div>

        <div className="space-y-12">
          {workflowSteps.map((step, index) => (
            <div key={index} className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-6 items-start">
              <div className="bg-emerald-50 dark:bg-emerald-950/50 p-4 rounded-xl flex-shrink-0">
                {step.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
