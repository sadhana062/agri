import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import VerificationApprovalClient from "./VerificationApprovalClient";

export default async function AdminVerificationPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") {
    redirect("/auth/login?error=UnauthorizedAdmin");
  }

  const requests = await db.verificationRequest.findMany({
    where: { status: "PENDING" },
    orderBy: { createdAt: "desc" },
    include: {
      company: true,
    },
  });

  return (
    <VerificationApprovalClient
      initialRequests={requests}
      adminUserId={session.user.id}
    />
  );
}
