import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import OrdersClient from "./OrdersClient";

export default async function FarmerOrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "FARMER") {
    redirect("/auth/login?error=UnauthorizedFarmer");
  }

  const farmer = await db.farmer.findUnique({
    where: { userId: session.user.id },
  });

  if (!farmer) {
    redirect("/auth/login");
  }

  const orders = await db.order.findMany({
    where: { farmerId: farmer.id },
    orderBy: { createdAt: "desc" },
    include: {
      buyer: true,
      items: { include: { product: true } },
      payment: true,
    },
  });

  return <OrdersClient initialOrders={orders} userId={session.user.id} />;
}
