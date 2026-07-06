import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import VerificationClient from "./VerificationClient";

export default async function CompanyVerificationPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "COMPANY_BUYER") {
    redirect("/auth/login?error=UnauthorizedCompany");
  }

  const company = await db.company.findUnique({
    where: { userId: session.user.id },
  });

  if (!company) {
    redirect("/auth/login");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Audit & Document Center</h2>
        <p className="text-xs text-slate-400 mt-1">Submit corporate registration documents to activate purchasing status.</p>
      </div>

      <VerificationClient company={company} userId={session.user.id} />
    </div>
  );
}
