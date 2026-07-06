"use client";

import React, { useState } from "react";
import { updateFarmProfile } from "@/actions/farmer";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function ProfileClient({
  farmer,
  userId,
}: {
  farmer: any;
  userId: string;
}) {
  const [formData, setFormData] = useState({
    farmName: farmer?.farmName || "",
    farmLocation: farmer?.farmLocation || "",
    farmSize: farmer?.farmSize || "",
    farmDescription: farmer?.farmDescription || "",
    farmImage: farmer?.farmImage || "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const res = await updateFarmProfile(userId, formData);
    if (res.success) {
      setStatus({ type: "success", text: "Farm profile settings updated successfully." });
    } else {
      setStatus({ type: "error", text: res.error || "Failed to update profile settings" });
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-6">
        Farm Profile Configuration
      </h3>

      {status && (
        <div className={`p-4 rounded-xl flex gap-3 text-sm mb-6 ${
          status.type === "success"
            ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-100"
            : "bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300 border border-red-100"
        }`}>
          {status.type === "success" ? <CheckCircle2 className="h-5 w-5 flex-shrink-0" /> : <AlertCircle className="h-5 w-5 flex-shrink-0" />}
          <span>{status.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Farm Name</label>
          <input
            type="text"
            required
            value={formData.farmName}
            onChange={(e) => setFormData({ ...formData, farmName: e.target.value })}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Location Origin</label>
            <input
              type="text"
              required
              value={formData.farmLocation}
              onChange={(e) => setFormData({ ...formData, farmLocation: e.target.value })}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Farm Size (Acres)</label>
            <input
              type="number"
              required
              value={formData.farmSize}
              onChange={(e) => setFormData({ ...formData, farmSize: e.target.value })}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Farm Cover Image URL</label>
          <input
            type="text"
            value={formData.farmImage}
            onChange={(e) => setFormData({ ...formData, farmImage: e.target.value })}
            placeholder="https://images.unsplash.com/..."
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Farm Operations Description</label>
          <textarea
            rows={4}
            value={formData.farmDescription}
            onChange={(e) => setFormData({ ...formData, farmDescription: e.target.value })}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white text-xs font-bold rounded-xl shadow flex items-center gap-1.5"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Update Farm Profile
        </button>
      </form>
    </div>
  );
}
