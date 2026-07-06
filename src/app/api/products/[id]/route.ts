import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { ProductSchema } from "@/validators";

// Update Product
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "FARMER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const farmer = await db.farmer.findUnique({
      where: { userId: session.user.id },
    });

    if (!farmer) {
      return NextResponse.json({ error: "Farmer profile not found" }, { status: 404 });
    }

    // Verify ownership
    const product = await db.product.findUnique({
      where: { id },
    });

    if (!product || product.farmerId !== farmer.id) {
      return NextResponse.json({ error: "Product not found or access denied" }, { status: 403 });
    }

    const body = await req.json();
    const validatedData = ProductSchema.parse(body);

    const updatedProduct = await db.product.update({
      where: { id },
      data: {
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
        description: `Updated product listing: ${updatedProduct.name}`,
      },
    });

    return NextResponse.json({ success: true, product: updatedProduct });
  } catch (error: any) {
    console.error(`PUT /api/products/[id] error:`, error);
    return NextResponse.json({ error: error.message || "Failed to update product" }, { status: 400 });
  }
}

// Delete Product
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "FARMER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const farmer = await db.farmer.findUnique({
      where: { userId: session.user.id },
    });

    if (!farmer) {
      return NextResponse.json({ error: "Farmer profile not found" }, { status: 404 });
    }

    // Verify ownership
    const product = await db.product.findUnique({
      where: { id },
    });

    if (!product || product.farmerId !== farmer.id) {
      return NextResponse.json({ error: "Product not found or access denied" }, { status: 403 });
    }

    await db.product.delete({
      where: { id },
    });

    await db.activityHistory.create({
      data: {
        userId: session.user.id,
        description: `Removed product listing: ${product.name}`,
      },
    });

    return NextResponse.json({ success: true, message: "Product deleted successfully" });
  } catch (error: any) {
    console.error(`DELETE /api/products/[id] error:`, error);
    return NextResponse.json({ error: error.message || "Failed to delete product" }, { status: 500 });
  }
}
