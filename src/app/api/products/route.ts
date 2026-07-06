import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { ProductSchema } from "@/validators";

// Get All Products
export async function GET() {
  try {
    const products = await db.product.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        category: true,
        farmer: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        reviews: true,
      },
    });

    return NextResponse.json({ success: true, products });
  } catch (error: any) {
    console.error("GET /api/products error:", error);
    return NextResponse.json({ error: error.message || "Failed to fetch products" }, { status: 500 });
  }
}

// Add Product
export async function POST(req: Request) {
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

    const body = await req.json();
    const validatedData = ProductSchema.parse(body);

    const product = await db.product.create({
      data: {
        farmerId: farmer.id,
        categoryId: validatedData.categoryId,
        name: validatedData.name,
        description: validatedData.description || "No description provided.",
        price: validatedData.price,
        quantity: validatedData.quantity,
        unit: validatedData.unit,
        imageUrl: validatedData.imageUrl || null,
      },
    });

    await db.activityHistory.create({
      data: {
        userId: session.user.id,
        description: `Listed a new product: ${product.name}`,
      },
    });

    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/products error:", error);
    return NextResponse.json({ error: error.message || "Failed to add product" }, { status: 400 });
  }
}
