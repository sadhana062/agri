import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Settings, User, Key, Bell, Shield } from "lucide-react";

export default async function AdminSettingsPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") {
    redirect("/auth/login?error=UnauthorizedAdmin");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">System Configuration</h2>
        <p className="text-xs text-slate-400 mt-1">Configure platform-wide compliance limits and security rules.</p>
      </div>

      <div className="max-w-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-emerald-600" />
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">Sourcing Verification Limits</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Toggle auto-approval thresholds and document auditing priorities.</p>
            </div>
          </div>
          <button className="text-xs font-bold text-emerald-600 hover:text-emerald-700">Edit</button>
        </div>

        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <Key className="h-5 w-5 text-emerald-600" />
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">Admin Privileges</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Invite new administrators and configure security tokens.</p>
            </div>
          </div>
          <button className="text-xs font-bold text-emerald-600 hover:text-emerald-700">Manage</button>
        </div>
      </div>
    </div>
  );
}
