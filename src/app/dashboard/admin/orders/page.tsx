import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";

export default async function AdminOrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") {
    redirect("/auth/login?error=UnauthorizedAdmin");
  }

  const orders = await db.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      buyer: true,
      farmer: true,
      items: { include: { product: true } },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Platform Sourcing Logs</h2>
        <p className="text-xs text-slate-400 mt-1">Global audit ledger of all active crop procurement transactions and trade fulfillment states.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-4">Order ID</th>
                <th className="p-4">Buying Firm</th>
                <th className="p-4">Farmer Origin</th>
                <th className="p-4">Crop Batch Details</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-400">
                    No procurement records registered yet.
                  </td>
                </tr>
              ) : (
                orders.map((o: any) => (
                  <tr key={o.id} className="text-slate-700 dark:text-slate-300">
                    <td className="p-4 font-mono font-bold">#{o.id.slice(0, 8)}</td>
                    <td className="p-4 font-semibold">{o.buyer.companyName}</td>
                    <td className="p-4 font-semibold">{o.farmer.farmName}</td>
                    <td className="p-4">
                      {o.items.map((item: any) => `${item.quantity} ${item.product.unit} of ${item.product.name}`).join(", ")}
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full font-bold text-[10px] ${
                        o.status === "DELIVERED"
                          ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600"
                          : "bg-amber-50 dark:bg-amber-950/40 text-amber-600"
                      }`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="p-4 text-right font-black text-slate-900 dark:text-white">
                      ${o.totalAmount.toLocaleString()}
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
