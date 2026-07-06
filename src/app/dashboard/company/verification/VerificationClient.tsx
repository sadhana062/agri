"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CompanyVerificationSchema } from "@/validators";
import { submitVerification } from "@/actions/company";
import { ShieldCheck, FileCheck, CheckCircle2, AlertCircle, Loader2, Info } from "lucide-react";

export default function VerificationClient({
  company,
  userId,
}: {
  company: any;
  userId: string;
}) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(CompanyVerificationSchema),
    defaultValues: {
      registrationNumber: company?.registrationNumber || "",
      gstNumber: company?.gstNumber || "",
      importExportLicense: company?.importExportLicense || "",
      gstDocUrl: "https://example.com/docs/gst.pdf",
      regDocUrl: "https://example.com/docs/registration.pdf",
      ieDocUrl: "https://example.com/docs/import_export.pdf",
      additionalDocUrl: "https://example.com/docs/additional.pdf",
    },
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    setStatus(null);
    try {
      const res = await submitVerification(userId, data);
      if (res.success) {
        setStatus({
          type: "success",
          text: "Verification package submitted successfully. Administrators are reviewing files.",
        });
      } else {
        setStatus({ type: "error", text: res.error || "Failed to submit verification request" });
      }
    } catch (err: any) {
      setStatus({ type: "error", text: err.message || "An error occurred" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-emerald-50 dark:bg-emerald-950 p-2.5 rounded-xl text-emerald-600 dark:text-emerald-400">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Verification Status</h3>
          <p className="text-xs text-slate-400">Manage corporate trade badges and compliance checklists.</p>
        </div>
      </div>

      {/* Overview stats info */}
      <div className="mb-6 p-4.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl flex gap-3 text-xs leading-relaxed text-slate-500">
        <Info className="h-5 w-5 text-emerald-600 flex-shrink-0" />
        <div>
          <span className="font-bold text-slate-700 dark:text-slate-300">Compliance Badge Requirement:</span>
          <p className="mt-1">Only verified firms can unlock direct farmer contact numbers, request shipping quotes, or checkout crop batches. Auditing standard turnaround is typically 4 hours.</p>
        </div>
      </div>

      {/* Current Status banner */}
      <div className="mb-8 flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-900/60 rounded-2xl text-xs font-bold">
        <span>Current Auditing Status:</span>
        <span className="bg-emerald-600 text-white dark:text-slate-900 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
          {company.verificationStatus}
        </span>
      </div>

      {status && (
        <div className={`p-4.5 rounded-2xl flex gap-3 text-sm mb-6 ${
          status.type === "success"
            ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-100"
            : "bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300 border border-red-100"
        }`}>
          {status.type === "success" ? <CheckCircle2 className="h-5 w-5 flex-shrink-0" /> : <AlertCircle className="h-5 w-5 flex-shrink-0" />}
          <span>{status.text}</span>
        </div>
      )}

      {company.isVerified ? (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-100 p-6 rounded-2xl text-center space-y-3">
          <ShieldCheck className="mx-auto h-12 w-12 text-emerald-500" />
          <h4 className="font-bold text-slate-950 dark:text-white">Profile Fully Audited & Verified</h4>
          <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
            Your credentials have been successfully authenticated. You have full trading clearance, direct logistics messaging options, and instant batch checkouts.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Registration Number</label>
            <input
              type="text"
              required
              {...register("registrationNumber")}
              placeholder="e.g. CORP-998822"
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
            />
            {errors.registrationNumber && <p className="text-[10px] text-red-500 mt-1">{errors.registrationNumber.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">GST Identification Number</label>
              <input
                type="text"
                required
                {...register("gstNumber")}
                placeholder="15-digit GST code"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
              />
              {errors.gstNumber && <p className="text-[10px] text-red-500 mt-1">{errors.gstNumber.message}</p>}
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Import Export License Code</label>
              <input
                type="text"
                required
                {...register("importExportLicense")}
                placeholder="e.g. IE-LIC-776655"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
              />
              {errors.importExportLicense && <p className="text-[10px] text-red-500 mt-1">{errors.importExportLicense.message}</p>}
            </div>
          </div>

          {/* Document upload links placeholders (for demonstration, using standard URLs) */}
          <div className="space-y-4 border-t border-slate-100 dark:border-slate-800 pt-4">
            <h4 className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest block">Audit Credentials PDF Links</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">GST Certificate PDF</label>
                <input
                  type="text"
                  required
                  {...register("gstDocUrl")}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Registration Proof PDF</label>
                <input
                  type="text"
                  required
                  {...register("regDocUrl")}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">IE License File URL</label>
                <input
                  type="text"
                  required
                  {...register("ieDocUrl")}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Additional Business Docs (Optional)</label>
                <input
                  type="text"
                  {...register("additionalDocUrl")}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white text-xs font-bold rounded-xl shadow flex items-center gap-1.5"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Submit Verification Package
          </button>
        </form>
      )}
    </div>
  );
}
