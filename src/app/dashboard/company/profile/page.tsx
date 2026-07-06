import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import ProfileClient from "./ProfileClient";

export default async function CompanyProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "COMPANY_BUYER") {
    redirect("/auth/login?error=UnauthorizedCompany");
  }

  const company = await db.company.findUnique({
    where: { userId: session.user.id },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Corporate Identity Settings</h2>
        <p className="text-xs text-slate-400 mt-1">Configure your corporate buyer credentials and export requirements.</p>
      </div>

      <ProfileClient company={company} userId={session.user.id} />
    </div>
  );
}
