import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { Bell, AlertCircle, ShoppingBag, ShieldAlert } from "lucide-react";

export default async function FarmerNotificationsPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "FARMER") {
    redirect("/auth/login?error=UnauthorizedFarmer");
  }

  const notifications = await db.notification.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Alerts Log</h2>
        <p className="text-xs text-slate-400 mt-1">Platform updates, verification logs, and incoming order notifications.</p>
      </div>

      <div className="max-w-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm divide-y divide-slate-100 dark:divide-slate-800/80">
        {notifications.length === 0 ? (
          <div className="text-center text-slate-400 py-12 text-sm">
            No system notifications received yet.
          </div>
        ) : (
          notifications.map((n: any) => (
            <div key={n.id} className="py-4.5 flex gap-4 first:pt-0 last:pb-0 items-start">
              <div className="bg-emerald-50 dark:bg-emerald-950/40 p-2.5 rounded-xl text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                <Bell className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{n.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{n.message}</p>
                <span className="text-[10px] text-slate-400 font-semibold block">
                  {new Date(n.createdAt).toLocaleString()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
