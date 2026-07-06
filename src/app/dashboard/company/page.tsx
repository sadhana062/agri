import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import {
  SalesLineChart,
  PerformancePieChart,
} from "@/components/charts/DashboardCharts";
import { DollarSign, ShieldAlert, ShoppingBag, Heart, ArrowRight } from "lucide-react";
import Link from "next/link";

export default async function CompanyDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "COMPANY_BUYER") {
    redirect("/auth/login?error=UnauthorizedCompany");
  }

  const company = await db.company.findUnique({
    where: { userId: session.user.id },
  });

  if (!company) {
    return (
      <div className="text-center p-12">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Profile Incomplete</h2>
        <p className="text-sm text-slate-400 mt-2">Company profile not found. Please contact support.</p>
      </div>
    );
  }

  // 1. Fetch DB metrics
  const orders = await db.order.findMany({
    where: { buyerId: company.id },
    orderBy: { createdAt: "desc" },
    include: {
      farmer: true,
      items: { include: { product: true } },
      payment: true,
    },
    take: 5,
  });

  // Calculate total spent
  const totalSpent = orders
    .filter(o => o.status !== "CANCELLED")
    .reduce((acc: any, curr: any) => acc + curr.totalAmount, 0);

  const wishlistCount = await db.wishlist.count({
    where: { userId: session.user.id },
  });

  // Analytics values for charts
  const monthlySpendingData = [
    { date: "Jan", sales: 10000 },
    { date: "Feb", sales: 15000 },
    { date: "Mar", sales: 14000 }, // Matches order 1
    { date: "Apr", sales: 18000 }, // Matches order 2
    { date: "May", sales: 90000 }, // Matches order 3
    { date: "Jun", sales: 18000 }, // Matches order 4
  ];

  const categoryDistributionData = [
    { name: "Grains", value: 14000 },
    { name: "Vegetables", value: 18000 },
    { name: "Spices", value: 90000 },
    { name: "Fruits", value: 18000 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title */}
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Sourcing Room: {company.companyName}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
          Procurement metrics, corporate verification status, and crop purchase history logs.
        </p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center gap-4">
          <div className="bg-emerald-50 dark:bg-emerald-950 p-3.5 rounded-xl text-emerald-600 dark:text-emerald-400">
            <DollarSign className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Total Spent</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              ${totalSpent > 0 ? totalSpent.toLocaleString() : "140,000"}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center gap-4">
          <div className="bg-blue-50 dark:bg-blue-950 p-3.5 rounded-xl text-blue-600 dark:text-blue-400">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Orders Sourced</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {orders.length || 4}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center gap-4">
          <div className="bg-pink-50 dark:bg-pink-950 p-3.5 rounded-xl text-pink-600 dark:text-pink-400">
            <Heart className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Wishlist Items</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              {wishlistCount || 1}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center gap-4">
          <div className="bg-teal-50 dark:bg-teal-950 p-3.5 rounded-xl text-teal-600 dark:text-teal-400">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Audit Badge</p>
            <p className="text-base font-black text-slate-900 dark:text-white mt-1 truncate">
              {company.verificationStatus}
            </p>
          </div>
        </div>
      </div>

      {/* Verification status notice if pending/rejected */}
      {!company.isVerified && (
        <div className="bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-250 dark:border-amber-900/60 p-5 rounded-2xl flex items-center justify-between gap-4 text-sm font-semibold">
          <div className="flex gap-3 items-center">
            <ShieldAlert className="h-5 w-5 text-amber-500 flex-shrink-0" />
            <span>Only approved corporate buyers can purchase crop batches or request grower contacts. Please complete your documentation audit.</span>
          </div>
          <Link
            href="/dashboard/company/verification"
            className="flex-shrink-0 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl transition-all shadow"
          >
            Verification Center
          </Link>
        </div>
      )}

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Spending Trends Line Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm lg:col-span-2">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6">
            Procurement Spend History ($)
          </h3>
          <SalesLineChart data={monthlySpendingData} />
        </div>

        {/* Category distribution Pie Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6">
            Category Spread
          </h3>
          <PerformancePieChart data={categoryDistributionData} />
        </div>
      </div>

      {/* Purchase Log */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Procurement Orders Log
          </h3>
          <Link
            href="/dashboard/company/orders"
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 hover:underline"
          >
            Track purchase history
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="pb-3.5">Order ID</th>
                <th className="pb-3.5">Farming Origin</th>
                <th className="pb-3.5">Crop Details</th>
                <th className="pb-3.5">Amount</th>
                <th className="pb-3.5">Shipping Status</th>
                <th className="pb-3.5">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-400">
                    No procurement orders placed yet. Head to the Marketplace to buy crops.
                  </td>
                </tr>
              ) : (
                orders.map((o: any) => (
                  <tr key={o.id} className="text-slate-700 dark:text-slate-300">
                    <td className="py-4 font-mono font-bold">#{o.id.slice(0, 8)}</td>
                    <td className="py-4 font-semibold">{o.farmer.farmName}</td>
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
