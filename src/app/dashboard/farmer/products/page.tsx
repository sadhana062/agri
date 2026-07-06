import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import ProductsClient from "./ProductsClient";

export default async function FarmerProductsPage() {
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

  const products = await db.product.findMany({
    where: { farmerId: farmer.id },
    orderBy: { createdAt: "desc" },
  });

  const categories = await db.category.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <ProductsClient
      initialProducts={products}
      categories={categories}
      userId={session.user.id}
    />
  );
}
