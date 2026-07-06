import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { Clock, Check, Truck, ClipboardCheck, XCircle } from "lucide-react";

export default async function CompanyOrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "COMPANY_BUYER") {
    redirect("/auth/login?error=UnauthorizedCompany");
  }

  const company = await db.company.findUnique({
    where: { userId: session.user.id },
  });

  if (!company) redirect("/auth/login");

  const orders = await db.order.findMany({
    where: { buyerId: company.id },
    orderBy: { createdAt: "desc" },
    include: {
      farmer: true,
      items: { include: { product: true } },
      payment: true,
    },
  });

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "DELIVERED":
        return "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 border border-emerald-100";
      case "CANCELLED":
        return "bg-red-50 dark:bg-red-950/40 text-red-600 border border-red-100";
      case "SHIPPED":
        return "bg-blue-50 dark:bg-blue-950/40 text-blue-600 border border-blue-100";
      default:
        return "bg-amber-50 dark:bg-amber-950/40 text-amber-600 border border-amber-100";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Procurement Order History</h2>
        <p className="text-xs text-slate-400 mt-1">Track crop logistics, shipping timelines, and payment status clearances.</p>
      </div>

      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 p-12 border border-slate-200/60 dark:border-slate-800 rounded-3xl text-center text-slate-400">
            No procurement orders placed yet. Explore Marketplace to buy.
          </div>
        ) : (
          orders.map((order: any) => (
            <div
              key={order.id}
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6.5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-shadow"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <span className="font-mono text-slate-900 dark:text-white text-sm">#{order.id.slice(0, 8)}</span>
                  <span>•</span>
                  <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  Origin Farm: {order.farmer.farmName}
                </h3>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-bold">Items Purchased:</span>{" "}
                  {order.items.map((i: any) => `${i.quantity} ${i.product.unit} of ${i.product.name}`).join(", ")}
                </div>
              </div>

              <div className="flex flex-col md:items-end gap-3 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100 dark:border-slate-800">
                <div className="text-left md:text-right">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Spent</span>
                  <span className="text-lg font-black text-slate-900 dark:text-white">${order.totalAmount.toLocaleString()}</span>
                </div>

                <div className="flex gap-2">
                  <span className={`inline-flex px-3 py-1.5 rounded-xl font-bold text-[10px] items-center gap-1 ${getStatusStyle(order.status)}`}>
                    {order.status}
                  </span>
                  <span className="inline-flex px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl font-bold text-[10px] text-slate-500">
                    Payment: {order.payment?.status || "PENDING"}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
