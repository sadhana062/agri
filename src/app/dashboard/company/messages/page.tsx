import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import MessagesClient from "@/app/dashboard/farmer/messages/MessagesClient";

export default async function CompanyMessagesPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "COMPANY_BUYER") {
    redirect("/auth/login?error=UnauthorizedCompany");
  }

  // Find all farmers in the system to allow starting conversations
  const farmers = await db.user.findMany({
    where: { role: "FARMER" },
    select: { id: true, name: true, email: true },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Negotiations Center</h2>
        <p className="text-xs text-slate-400 mt-1">Direct messaging channels with verified crop growers.</p>
      </div>

      <MessagesClient partners={farmers} userId={session.user.id} />
    </div>
  );
}
