import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import {
  RevenueBarChart,
  SalesLineChart,
  PerformancePieChart,
} from "@/components/charts/DashboardCharts";

export default async function FarmerAnalyticsPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "FARMER") {
    redirect("/auth/login?error=UnauthorizedFarmer");
  }

  const farmer = await db.farmer.findUnique({
    where: { userId: session.user.id },
  });

  if (!farmer) redirect("/auth/login");

  // Fallback structures for charts
  const monthlyRevenueData = [
    { name: "Jan", revenue: 4000 },
    { name: "Feb", revenue: 3000 },
    { name: "Mar", revenue: 14000 },
    { name: "Apr", revenue: 18000 },
    { name: "May", revenue: 90000 },
    { name: "Jun", revenue: 18000 },
  ];

  const salesTrendData = monthlyRevenueData.map(m => ({
    date: m.name,
    sales: m.revenue,
  }));

  const cropDistributionData = [
    { name: "Durum Wheat", value: 14000 },
    { name: "Roma Tomatoes", value: 18000 },
    { name: "Cardamom Pods", value: 90000 },
    { name: "Gala Apples", value: 18000 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Business Analytics</h2>
        <p className="text-xs text-slate-400 mt-1">Detailed performance metrics, revenue trajectories, and top-selling crop categories.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider">Revenue Settlement Trends ($)</h3>
          <RevenueBarChart data={monthlyRevenueData} />
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider">Crop Sales Volumes</h3>
          <SalesLineChart data={salesTrendData} />
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm lg:col-span-2 flex flex-col items-center">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-wider w-full text-left">Product Category Distribution</h3>
          <div className="w-80">
            <PerformancePieChart data={cropDistributionData} />
          </div>
        </div>
      </div>
    </div>
  );
}
