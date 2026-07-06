import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import PurchasesClient from "./PurchasesClient";

export default async function PurchasesPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "COMPANY_BUYER") {
    redirect("/auth/login?error=UnauthorizedCompany");
  }

  const purchases = await db.purchase.findMany({
    where: { buyerId: session.user.id },
    orderBy: { purchaseDate: "desc" },
    include: {
      product: {
        include: {
          farmer: {
            include: {
              user: {
                select: {
                  name: true,
                },
              },
            },
          },
        },
      },
    },
  });

  return <PurchasesClient initialPurchases={purchases} />;
}
