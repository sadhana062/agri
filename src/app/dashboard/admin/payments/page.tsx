import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";

export default async function AdminPaymentsPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") {
    redirect("/auth/login?error=UnauthorizedAdmin");
  }

  const payments = await db.payment.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      order: {
        include: {
          buyer: true,
          farmer: true,
        },
      },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Escrow Payment Auditing</h2>
        <p className="text-xs text-slate-400 mt-1">Audit escrow accounts, corporate bank references, and global transaction values.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-4">Transaction ID</th>
                <th className="p-4">Buying Firm</th>
                <th className="p-4">Farming Origin</th>
                <th className="p-4">Method</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Settled Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {payments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-400">
                    No transactions registered.
                  </td>
                </tr>
              ) : (
                payments.map((p: any) => (
                  <tr key={p.id} className="text-slate-700 dark:text-slate-300">
                    <td className="p-4 font-mono font-bold">{p.transactionId}</td>
                    <td className="p-4 font-semibold">{p.order.buyer.companyName}</td>
                    <td className="p-4 font-semibold">{p.order.farmer.farmName}</td>
                    <td className="p-4">{p.paymentMethod}</td>
                    <td className="p-4 font-bold text-emerald-600">{p.status}</td>
                    <td className="p-4 text-right font-black text-slate-900 dark:text-white">
                      ${p.amount.toLocaleString()}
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
