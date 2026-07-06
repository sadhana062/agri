import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import ProfileClient from "./ProfileClient";

export default async function FarmerProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "FARMER") {
    redirect("/auth/login?error=UnauthorizedFarmer");
  }

  const farmer = await db.farmer.findUnique({
    where: { userId: session.user.id },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Producer Settings</h2>
        <p className="text-xs text-slate-400 mt-1">Configure your farm listing tags and export capabilities.</p>
      </div>

      <ProfileClient farmer={farmer} userId={session.user.id} />
    </div>
  );
}
