"use client";

import React, { useState } from "react";
import { processCompanyVerification } from "@/actions/admin";
import { ShieldCheck, XCircle, FileText, Check, AlertTriangle, Loader2 } from "lucide-react";

interface Request {
  id: string;
  companyId: string;
  gstDocUrl: string | null;
  regDocUrl: string | null;
  ieDocUrl: string | null;
  additionalDocUrl: string | null;
  status: string;
  createdAt: Date;
  company: {
    companyName: string;
    registrationNumber: string | null;
    gstNumber: string | null;
    importExportLicense: string | null;
  };
}

export default function VerificationApprovalClient({
  initialRequests,
  adminUserId,
}: {
  initialRequests: any[];
  adminUserId: string;
}) {
  const [requests, setRequests] = useState<Request[]>(initialRequests);
  const [feedback, setFeedback] = useState("");
  const [processingId, setProcessingId] = useState<string | null>(null);

  const handleAction = async (requestId: string, companyId: string, action: "APPROVED" | "REJECTED") => {
    setProcessingId(requestId);
    try {
      const res = await processCompanyVerification(requestId, companyId, action, feedback, adminUserId);
      if (res.success) {
        setRequests(requests.filter((r) => r.id !== requestId));
        setFeedback("");
      } else {
        alert(res.error || "Failed to process verification ticket");
      }
    } catch (err: any) {
      alert("Error processing verification");
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Corporate Compliance Audits</h2>
        <p className="text-xs text-slate-400 mt-1">Review uploaded GST filings, company records, and Import-Export credentials.</p>
      </div>

      <div className="space-y-6">
        {requests.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-16 text-center text-slate-400">
            <ShieldCheck className="mx-auto h-12 w-12 text-emerald-500 mb-4" />
            <h4 className="font-bold text-slate-900 dark:text-white">All Clear!</h4>
            <p className="text-xs text-slate-400 mt-1.5">No pending company verification tickets found.</p>
          </div>
        ) : (
          requests.map((req) => (
            <div
              key={req.id}
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6.5 shadow-sm space-y-6"
            >
              {/* Request Header */}
              <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{req.company.companyName}</h3>
                  <p className="text-xs text-slate-400 mt-1">Submitted on: {new Date(req.createdAt).toLocaleString()}</p>
                </div>
                <span className="bg-amber-500 text-slate-900 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                  {req.status}
                </span>
              </div>

              {/* Spec Values */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-850 p-4.5 rounded-2xl text-xs">
                <div>
                  <span className="text-slate-400 font-bold block mb-1">Registration Number</span>
                  <span className="font-bold text-slate-800 dark:text-slate-250">{req.company.registrationNumber || "N/A"}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block mb-1">GST ID</span>
                  <span className="font-bold text-slate-800 dark:text-slate-250">{req.company.gstNumber || "N/A"}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block mb-1">IE License Code</span>
                  <span className="font-bold text-slate-800 dark:text-slate-250">{req.company.importExportLicense || "N/A"}</span>
                </div>
              </div>

              {/* Documents Links */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest block">Audit Documents package</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <a
                    href={req.gstDocUrl || "#"}
                    target="_blank"
                    className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-xl text-xs hover:text-emerald-500 transition-colors"
                  >
                    <FileText className="h-4.5 w-4.5 text-red-500 flex-shrink-0" />
                    <span className="truncate font-semibold">GST_Certificate.pdf</span>
                  </a>
                  <a
                    href={req.regDocUrl || "#"}
                    target="_blank"
                    className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-xl text-xs hover:text-emerald-500 transition-colors"
                  >
                    <FileText className="h-4.5 w-4.5 text-red-500 flex-shrink-0" />
                    <span className="truncate font-semibold">Registration_File.pdf</span>
                  </a>
                  <a
                    href={req.ieDocUrl || "#"}
                    target="_blank"
                    className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-xl text-xs hover:text-emerald-500 transition-colors"
                  >
                    <FileText className="h-4.5 w-4.5 text-red-500 flex-shrink-0" />
                    <span className="truncate font-semibold">ImportExport_License.pdf</span>
                  </a>
                  {req.additionalDocUrl && (
                    <a
                      href={req.additionalDocUrl}
                      target="_blank"
                      className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-xl text-xs hover:text-emerald-500 transition-colors"
                    >
                      <FileText className="h-4.5 w-4.5 text-slate-500 flex-shrink-0" />
                      <span className="truncate font-semibold">Additional_Docs.pdf</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Action Board */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row gap-4 items-end">
                <div className="flex-grow w-full">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Audit Decision Feedback Note</label>
                  <input
                    type="text"
                    required
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Provide details on verification decisions (e.g. All matched, or GST invalid)..."
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
                  />
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                  <button
                    onClick={() => handleAction(req.id, req.companyId, "APPROVED")}
                    disabled={processingId === req.id || !feedback.trim()}
                    className="w-full md:w-auto px-4.5 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white font-bold text-xs rounded-xl shadow transition-all active:scale-95 flex items-center justify-center gap-1.5"
                  >
                    {processingId === req.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                    Approve
                  </button>
                  <button
                    onClick={() => handleAction(req.id, req.companyId, "REJECTED")}
                    disabled={processingId === req.id || !feedback.trim()}
                    className="w-full md:w-auto px-4.5 py-3 bg-red-600 hover:bg-red-700 disabled:bg-slate-400 text-white font-bold text-xs rounded-xl shadow transition-all active:scale-95 flex items-center justify-center gap-1.5"
                  >
                    {processingId === req.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <XCircle className="h-4 w-4" />}
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
