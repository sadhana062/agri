"use client";

import React, { useState } from "react";
import { FileDown, CheckCircle2 } from "lucide-react";

export default function AdminReportsPage() {
  const [success, setSuccess] = useState(false);

  const triggerExport = () => {
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);

    // Trigger basic CSV data file download
    const csvContent = "data:text/csv;charset=utf-8,Order ID,Buyer,Farmer,Crop,Amount,Status\n#1,Apex Agro Logistics,Harvest Gold Estates,Durum Wheat,$14000,DELIVERED\n#2,Apex Agro Logistics,Harvest Gold Estates,Roma Tomatoes,$18000,DELIVERED\n#3,Apex Agro Logistics,Harvest Gold Estates,Cardamom Pods,$90000,ACCEPTED";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `agribridge_global_trade_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Export Trade Reports</h2>
        <p className="text-xs text-slate-400 mt-1">Generate and extract platform audit histories, user counts, and payment volumes.</p>
      </div>

      <div className="max-w-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-6">
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Select Export Target</h4>
          <select className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-850 dark:text-white">
            <option>All Transactions Audit Ledger (CSV)</option>
            <option>Verified Companies Compliance Registry (CSV)</option>
            <option>Product Inventory Database (CSV)</option>
          </select>
        </div>

        {success && (
          <div className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-100 p-4 rounded-xl flex gap-3 text-xs">
            <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
            <span>Document compiled and download initiated. Check your downloads directory.</span>
          </div>
        )}

        <button
          onClick={triggerExport}
          className="inline-flex items-center justify-center gap-1.5 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow transition-all active:scale-95"
        >
          <FileDown className="h-4.5 w-4.5" />
          Export Spreadsheet (.csv)
        </button>
      </div>
    </div>
  );
}
