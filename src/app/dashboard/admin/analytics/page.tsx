import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import {
  UserGrowthAreaChart,
  RevenueBarChart,
  PerformancePieChart,
} from "@/components/charts/DashboardCharts";

export default async function AdminAnalyticsPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") {
    redirect("/auth/login?error=UnauthorizedAdmin");
  }

  // Fallbacks for charts
  const userGrowth = [
    { month: "Jan", users: 5 },
    { month: "Feb", users: 8 },
    { month: "Mar", users: 15 },
    { month: "Apr", users: 22 },
    { month: "May", users: 30 },
    { month: "Jun", users: 48 },
  ];

  const transactionData = [
    { name: "Jan", revenue: 12000 },
    { name: "Feb", revenue: 18000 },
    { name: "Mar", revenue: 24000 },
    { name: "Apr", revenue: 22000 },
    { name: "May", revenue: 35000 },
    { name: "Jun", revenue: 48000 },
  ];

  const cropPerformance = [
    { name: "Grains", value: 3 },
    { name: "Vegetables", value: 5 },
    { name: "Spices", value: 2 },
    { name: "Fruits", value: 4 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Platform Business Analytics</h2>
        <p className="text-xs text-slate-400 mt-1">Detailed performance metrics, transaction volumes, and category distributions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider">User Registration Growth</h3>
          <UserGrowthAreaChart data={userGrowth} />
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider">Transaction Volumes ($)</h3>
          <RevenueBarChart data={transactionData} />
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm lg:col-span-2 flex flex-col items-center">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider w-full text-left">Listed Crops by Category</h3>
          <div className="w-80">
            <PerformancePieChart data={cropPerformance} />
          </div>
        </div>
      </div>
    </div>
  );
}
