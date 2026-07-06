import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import {
  SalesLineChart,
  PerformancePieChart,
} from "@/components/charts/DashboardCharts";

export default async function CompanyAnalyticsPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "COMPANY_BUYER") {
    redirect("/auth/login?error=UnauthorizedCompany");
  }

  const company = await db.company.findUnique({
    where: { userId: session.user.id },
  });

  if (!company) redirect("/auth/login");

  // Fallbacks for charts
  const spendingTrends = [
    { date: "Jan", sales: 10000 },
    { date: "Feb", sales: 15000 },
    { date: "Mar", sales: 22000 },
    { date: "Apr", sales: 18000 },
    { date: "May", sales: 25000 },
    { date: "Jun", sales: 30000 },
  ];

  const categoryDistribution = [
    { name: "Grains", value: 14000 },
    { name: "Vegetables", value: 18000 },
    { name: "Spices", value: 90000 },
    { name: "Fruits", value: 18000 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Procurement Spend Analytics</h2>
        <p className="text-xs text-slate-400 mt-1">Detailed graphs of sourcing spend budgets and crop categories splits.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider">Spend History Trends ($)</h3>
          <SalesLineChart data={spendingTrends} />
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col items-center">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider w-full text-left">Category Sourcing Distribution</h3>
          <div className="w-80">
            <PerformancePieChart data={categoryDistribution} />
          </div>
        </div>
      </div>
    </div>
  );
}
