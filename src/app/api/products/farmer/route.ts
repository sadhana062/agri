import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "FARMER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const farmer = await db.farmer.findUnique({
      where: { userId: session.user.id },
    });

    if (!farmer) {
      return NextResponse.json({ error: "Farmer profile not found" }, { status: 404 });
    }

    const products = await db.product.findMany({
      where: { farmerId: farmer.id },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, products });
  } catch (error: any) {
    console.error("GET /api/products/farmer error:", error);
    return NextResponse.json({ error: error.message || "Failed to fetch farmer products" }, { status: 500 });
  }
}
