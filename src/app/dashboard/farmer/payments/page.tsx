import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { CreditCard, ArrowDownRight, CheckCircle2, Clock } from "lucide-react";

export default async function FarmerPaymentsPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "FARMER") {
    redirect("/auth/login?error=UnauthorizedFarmer");
  }

  const farmer = await db.farmer.findUnique({
    where: { userId: session.user.id },
  });

  if (!farmer) redirect("/auth/login");

  const payments = await db.payment.findMany({
    where: {
      order: { farmerId: farmer.id },
    },
    orderBy: { createdAt: "desc" },
    include: {
      order: {
        include: { buyer: true },
      },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Revenue Settlement</h2>
        <p className="text-xs text-slate-400 mt-1">Audit escrow transfers, banking references, and payout schedules.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-4">Transaction ID</th>
                <th className="p-4">Buyer Entity</th>
                <th className="p-4">Payment Method</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {payments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-400">
                    No transactions registered yet. Settlements initiate upon order checkouts.
                  </td>
                </tr>
              ) : (
                payments.map((p: any) => (
                  <tr key={p.id} className="text-slate-700 dark:text-slate-300">
                    <td className="p-4 font-mono font-semibold">{p.transactionId}</td>
                    <td className="p-4 font-semibold">{p.order.buyer.companyName}</td>
                    <td className="p-4">{p.paymentMethod}</td>
                    <td className="p-4">{new Date(p.createdAt).toLocaleDateString()}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold text-[10px] ${
                        p.status === "COMPLETED"
                          ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600"
                          : "bg-amber-50 dark:bg-amber-950/40 text-amber-600"
                      }`}>
                        {p.status === "COMPLETED" ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
                        {p.status}
                      </span>
                    </td>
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
