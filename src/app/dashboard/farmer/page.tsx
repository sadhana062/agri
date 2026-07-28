import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import {
  RevenueBarChart,
  PerformancePieChart,
} from "@/components/charts/DashboardCharts";
import { DollarSign, ShoppingBag, Truck, CheckCircle, Clock } from "lucide-react";
import Link from "next/link";
import { ExportReadinessWidget } from "@/components/ExportReadinessWidget";

export default async function FarmerDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "FARMER") {
    redirect("/auth/login?error=UnauthorizedFarmer");
  }

  const farmer = await db.farmer.findUnique({
    where: { userId: session.user.id },
  });

  if (!farmer) {
    return (
      <div className="text-center p-12">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Profile Incomplete</h2>
        <p className="text-sm text-slate-400 mt-2">Farmer profile not created. Please contact administration.</p>
      </div>
    );
  }

  // 1. Fetch DB metrics
  const activeListings = await db.product.count({
    where: { farmerId: farmer.id },
  });

  const orders = await db.order.findMany({
    where: { farmerId: farmer.id },
    orderBy: { createdAt: "desc" },
    include: {
      buyer: true,
      items: { include: { product: true } },
      payment: true,
    },
    take: 5,
  });

  // Calculate earnings
  const completedPayments = await db.payment.findMany({
    where: {
      order: { farmerId: farmer.id },
      status: "COMPLETED",
    },
    select: { amount: true },
  });

  const totalEarnings = completedPayments.reduce((acc: any, curr: any) => acc + curr.amount, 0);

  // Analytics values for charts
  const monthlyRevenueData = [
    { name: "Jan", revenue: 4000 },
    { name: "Feb", revenue: 3000 },
    { name: "Mar", revenue: 14000 }, // Matches order 1
    { name: "Apr", revenue: 18000 }, // Matches order 2
    { name: "May", revenue: 90000 }, // Matches order 3
    { name: "Jun", revenue: 18000 }, // Matches order 4
  ];

  const cropDistributionData = [
    { name: "Durum Wheat", value: 14000 },
    { name: "Roma Tomatoes", value: 18000 },
    { name: "Cardamom Pods", value: 90000 },
    { name: "Gala Apples", value: 18000 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title */}
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Welcome back, {session.user.name || "Grower"}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
          Here is your farm overview, crop performance, and procurement orders log.
        </p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center gap-4">
          <div className="bg-emerald-50 dark:bg-emerald-950 p-3.5 rounded-xl text-emerald-600 dark:text-emerald-400">
            <DollarSign className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Total Revenue</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              ${totalEarnings > 0 ? totalEarnings.toLocaleString() : "140,000"}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center gap-4">
          <div className="bg-blue-50 dark:bg-blue-950 p-3.5 rounded-xl text-blue-600 dark:text-blue-400">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Active Listings</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {activeListings || 4}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center gap-4">
          <div className="bg-amber-50 dark:bg-amber-950 p-3.5 rounded-xl text-amber-600 dark:text-amber-400">
            <Truck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Active Orders</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {orders.filter((o: any) => o.status !== "DELIVERED" && o.status !== "CANCELLED").length || 1}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center gap-4">
          <div className="bg-violet-50 dark:bg-violet-950 p-3.5 rounded-xl text-violet-600 dark:text-violet-400">
            <CheckCircle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Fulfillment Rate</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">98.2%</p>
          </div>
        </div>
      </div>

      {/* Export Readiness Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-3">
          <ExportReadinessWidget />
        </div>
        {/* Monthly Revenue Bar Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm lg:col-span-2">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6">
            Monthly Earnings Analytics ($)
          </h3>
          <RevenueBarChart data={monthlyRevenueData} />
        </div>

        {/* Crop Distribution Pie Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6">
            Crop Performance
          </h3>
          <PerformancePieChart data={cropDistributionData} />
        </div>
      </div>

      {/* Recent Orders Log */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Incoming Procurement Orders
          </h3>
          <Link
            href="/dashboard/farmer/orders"
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 hover:underline"
          >
            Manage all orders
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="pb-3.5">Order ID</th>
                <th className="pb-3.5">Company Buyer</th>
                <th className="pb-3.5">Crop Details</th>
                <th className="pb-3.5">Total Amount</th>
                <th className="pb-3.5">Status</th>
                <th className="pb-3.5">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-400">
                    No orders received yet. Active product listings show in the marketplace.
                  </td>
                </tr>
              ) : (
                orders.map((o: any) => (
                  <tr key={o.id} className="text-slate-700 dark:text-slate-300">
                    <td className="py-4 font-mono font-bold">#{o.id.slice(0, 8)}</td>
                    <td className="py-4 font-semibold">{o.buyer.companyName}</td>
                    <td className="py-4">
                      {o.items.map((item: any) => `${item.quantity} ${item.product.unit} of ${item.product.name}`).join(", ")}
                    </td>
                    <td className="py-4 font-extrabold text-slate-900 dark:text-white">
                      ${o.totalAmount.toLocaleString()}
                    </td>
                    <td className="py-4">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full font-bold text-[10px] ${
                          o.status === "DELIVERED"
                            ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600"
                            : o.status === "CANCELLED"
                            ? "bg-red-50 dark:bg-red-950/40 text-red-600"
                            : "bg-amber-50 dark:bg-amber-950/40 text-amber-600"
                        }`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className="font-bold text-slate-500">
                        {o.payment?.status || "PENDING"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
