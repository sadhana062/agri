"use server";

import { db } from "@/lib/db";
import { ProductSchema } from "@/validators";
import { revalidatePath } from "next/cache";

export async function getFarmerProfile(userId: string) {
  try {
    const farmer = await db.farmer.findUnique({
      where: { userId },
      include: { user: true },
    });
    return { success: true, farmer };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function updateFarmProfile(userId: string, data: any) {
  try {
    const farmer = await db.farmer.update({
      where: { userId },
      data: {
        farmName: data.farmName,
        farmLocation: data.farmLocation,
        farmSize: Number(data.farmSize),
        farmDescription: data.farmDescription,
        farmImage: data.farmImage,
      },
    });

    await db.activityHistory.create({
      data: {
        userId,
        description: "Updated farm profile settings.",
      },
    });

    revalidatePath("/dashboard/farmer/profile");
    return { success: true, farmer };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function createProduct(userId: string, productData: any) {
  try {
    const farmer = await db.farmer.findUnique({
      where: { userId },
    });

    if (!farmer) {
      return { success: false, error: "Farmer profile not found" };
    }

    const validatedData = ProductSchema.parse(productData);

    const product = await db.product.create({
      data: {
        farmerId: farmer.id,
        categoryId: validatedData.categoryId,
        name: validatedData.name,
        description: validatedData.description || "No description provided.",
        price: validatedData.price,
        quantity: validatedData.quantity,
        unit: validatedData.unit,
        imageUrl: validatedData.imageUrl,
      },
    });

    await db.activityHistory.create({
      data: {
        userId,
        description: `Listed a new product: ${product.name}`,
      },
    });

    revalidatePath("/dashboard/farmer/products");
    revalidatePath("/marketplace");
    return { success: true, product };
  } catch (error: any) {
    console.error("Create product error:", error);
    return { success: false, error: error.message || "Failed to list product" };
  }
}

export async function updateProduct(productId: string, userId: string, productData: any) {
  try {
    const farmer = await db.farmer.findUnique({
      where: { userId },
    });

    if (!farmer) {
      return { success: false, error: "Farmer profile not found" };
    }

    const validatedData = ProductSchema.parse(productData);

    const product = await db.product.update({
      where: { id: productId, farmerId: farmer.id },
      data: {
        categoryId: validatedData.categoryId,
        name: validatedData.name,
        description: validatedData.description || "No description provided.",
        price: validatedData.price,
        quantity: validatedData.quantity,
        unit: validatedData.unit,
        imageUrl: validatedData.imageUrl,
      },
    });

    await db.activityHistory.create({
      data: {
        userId,
        description: `Updated product listing: ${product.name}`,
      },
    });

    revalidatePath("/dashboard/farmer/products");
    revalidatePath("/marketplace");
    return { success: true, product };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to update product" };
  }
}

export async function deleteProduct(productId: string, userId: string) {
  try {
    const farmer = await db.farmer.findUnique({
      where: { userId },
    });

    if (!farmer) {
      return { success: false, error: "Farmer profile not found" };
    }

    const product = await db.product.delete({
      where: { id: productId, farmerId: farmer.id },
    });

    await db.activityHistory.create({
      data: {
        userId,
        description: `Removed product listing: ${product.name}`,
      },
    });

    revalidatePath("/dashboard/farmer/products");
    revalidatePath("/marketplace");
    return { success: true, deletedProduct: product };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function updateOrderStatus(orderId: string, status: any, userId: string) {
  try {
    const order = await db.order.update({
      where: { id: orderId },
      data: { status },
      include: { buyer: { include: { user: true } } },
    });

    // Notify buyer
    await db.notification.create({
      data: {
        userId: order.buyer.userId,
        title: `Order Status Updated`,
        message: `Your order #${order.id.slice(0, 8)} is now marked as "${status}".`,
        type: "ORDER_UPDATE",
      },
    });

    await db.activityHistory.create({
      data: {
        userId,
        description: `Updated status of order #${order.id.slice(0, 8)} to ${status.toLowerCase()}.`,
      },
    });

    revalidatePath("/dashboard/farmer/orders");
    revalidatePath("/dashboard/company/orders");
    return { success: true, order };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
