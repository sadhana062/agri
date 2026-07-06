import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import MessagesClient from "./MessagesClient";

export default async function FarmerMessagesPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "FARMER") {
    redirect("/auth/login?error=UnauthorizedFarmer");
  }

  // Find all buyers in the system to allow starting conversations
  const buyers = await db.user.findMany({
    where: { role: "COMPANY_BUYER" },
    select: { id: true, name: true, email: true },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Negotiations Center</h2>
        <p className="text-xs text-slate-400 mt-1">Direct messaging channels with verified purchasing firms.</p>
      </div>

      <MessagesClient partners={buyers} userId={session.user.id} />
    </div>
  );
}
