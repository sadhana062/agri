import React from "react";
import Link from "next/link";
import { Check, ShieldCheck, TrendingUp, DollarSign } from "lucide-react";

export default function FarmersPage() {
  const benefits = [
    { title: "Direct Market Reach", desc: "Sell crop batches directly to domestic and international corporations without broker fees." },
    { title: "Price Control & Security", desc: "List crop batches at your desired price per unit with secure Escrow bank settlements." },
    { title: "Logistics Assistance", desc: "Corporate buyers handle import/export logistics and shipping details upon contract signing." },
    { title: "Predictable Earnings", desc: "Review upcoming bulk procurement orders to plan your sowing and harvest schedule." },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-1">Empowering Producers</span>
          <h1 className="font-display text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Direct Trade for Agricultural Farmers
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Gain direct access to multinational buyers, secure high-volume procurement contracts, and increase your farming profits.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {benefits.map((b, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex gap-4">
              <div className="bg-emerald-50 dark:bg-emerald-950 p-2.5 rounded-xl h-fit">
                <Check className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{b.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Panel */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4">Start Selling Direct Today</h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            Register your farm, define your acreage details, and list your current crop batches for verified corporate buyers.
          </p>
          <Link
            href="/auth/register?role=FARMER"
            className="inline-flex items-center justify-center px-6 py-3 bg-emerald-600 hover:bg-emerald-700 font-bold rounded-xl transition-colors shadow-md"
          >
            Create Farmer Account
          </Link>
        </div>
      </div>
    </div>
  );
}
