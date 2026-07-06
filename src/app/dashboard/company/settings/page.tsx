import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Settings, User, Key, Bell, Shield } from "lucide-react";

export default async function CompanySettingsPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "COMPANY_BUYER") {
    redirect("/auth/login?error=UnauthorizedCompany");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Settings Portal</h2>
        <p className="text-xs text-slate-400 mt-1">Configure security levels, notification preferences, and API tokens.</p>
      </div>

      <div className="max-w-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-emerald-600" />
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">Sourcing Profile</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Manage your corporate credentials and contact details.</p>
            </div>
          </div>
          <button className="text-xs font-bold text-emerald-600 hover:text-emerald-700">Edit</button>
        </div>

        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <Key className="h-5 w-5 text-emerald-600" />
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">Access Credentials</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Manage passwords and secure tokens.</p>
            </div>
          </div>
          <button className="text-xs font-bold text-emerald-600 hover:text-emerald-700">Manage</button>
        </div>

        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-emerald-600" />
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">Notification Feeds</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Configure compliance updates and shipping signals.</p>
            </div>
          </div>
          <button className="text-xs font-bold text-emerald-600 hover:text-emerald-700">Configure</button>
        </div>
      </div>
    </div>
  );
}
