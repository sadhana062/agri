import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { User, ShieldAlert, Star } from "lucide-react";

export default async function AdminUsersPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") {
    redirect("/auth/login?error=UnauthorizedAdmin");
  }

  const users = await db.user.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      farmer: true,
      company: true,
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Trader Registry</h2>
        <p className="text-xs text-slate-400 mt-1">Review register entries, active profile roles, and account state checks.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-4">Name</th>
                <th className="p-4">Email Address</th>
                <th className="p-4">Platform Role</th>
                <th className="p-4">Properties</th>
                <th className="p-4">Joined Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {users.map((u: any) => (
                <tr key={u.id} className="text-slate-700 dark:text-slate-300">
                  <td className="p-4 font-bold text-slate-950 dark:text-white">{u.name || "N/A"}</td>
                  <td className="p-4 font-semibold">{u.email}</td>
                  <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400">{u.role}</td>
                  <td className="p-4">
                    {u.role === "FARMER" && u.farmer ? (
                      <span className="truncate block max-w-[150px]">Farm: {u.farmer.farmName}</span>
                    ) : u.role === "COMPANY_BUYER" && u.company ? (
                      <span className="truncate block max-w-[150px]">Company: {u.company.companyName}</span>
                    ) : (
                      <span className="text-slate-400">System Admin</span>
                    )}
                  </td>
                  <td className="p-4">{new Date(u.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
