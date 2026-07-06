"use server";

import { db } from "@/lib/db";
import { CompanyVerificationSchema, PlaceOrderSchema } from "@/validators";
import { revalidatePath } from "next/cache";

export async function getCompanyProfile(userId: string) {
  try {
    const company = await db.company.findUnique({
      where: { userId },
      include: { user: true },
    });
    return { success: true, company };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function updateCompanyProfile(userId: string, data: any) {
  try {
    const company = await db.company.update({
      where: { userId },
      data: {
        companyName: data.companyName,
        registrationNumber: data.registrationNumber,
        gstNumber: data.gstNumber,
        importExportLicense: data.importExportLicense,
      },
    });

    await db.activityHistory.create({
      data: {
        userId,
        description: "Updated company profile details.",
      },
    });

    revalidatePath("/dashboard/company/profile");
    return { success: true, company };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function submitVerification(userId: string, docData: any) {
  try {
    const company = await db.company.findUnique({
      where: { userId },
    });

    if (!company) {
      return { success: false, error: "Company profile not found" };
    }

    const validatedData = CompanyVerificationSchema.parse(docData);

    const result = await db.$transaction(async (tx: any) => {
      // 1. Update company status to PENDING verification, and document strings
      const updatedCompany = await tx.company.update({
        where: { id: company.id },
        data: {
          registrationNumber: validatedData.registrationNumber,
          gstNumber: validatedData.gstNumber,
          importExportLicense: validatedData.importExportLicense,
          documentUrl: validatedData.additionalDocUrl || validatedData.gstDocUrl,
          verificationStatus: "PENDING",
        },
      });

      // 2. Create the VerificationRequest log entry
      const request = await tx.verificationRequest.create({
        data: {
          companyId: company.id,
          gstDocUrl: validatedData.gstDocUrl,
          regDocUrl: validatedData.regDocUrl,
          ieDocUrl: validatedData.ieDocUrl,
          additionalDocUrl: validatedData.additionalDocUrl,
          status: "PENDING",
        },
      });

      // 3. Log user activity
      await tx.activityHistory.create({
        data: {
          userId,
          description: "Submitted verification documentation.",
        },
      });

      return { company: updatedCompany, request };
    });

    revalidatePath("/dashboard/company/verification");
    return { success: true, ...result };
  } catch (error: any) {
    console.error("Verification submit error:", error);
    return { success: false, error: error.message || "Failed to submit verification" };
  }
}

export async function placeOrder(userId: string, orderData: any) {
  try {
    const company = await db.company.findUnique({
      where: { userId },
    });

    if (!company) {
      return { success: false, error: "Buyer profile not found" };
    }

    if (!company.isVerified) {
      return { success: false, error: "Only verified companies can place orders. Please complete verification." };
    }

    const validatedData = PlaceOrderSchema.parse(orderData);
    const { productId, quantity, paymentMethod } = validatedData;

    // Run Order Creation and Stock Deduction in a Database Transaction
    const result = await db.$transaction(async (tx) => {
      // 1. Retrieve the product and lock it (or check stock)
      const product = await tx.product.findUnique({
        where: { id: productId },
        include: { farmer: true },
      });

      if (!product) {
        throw new Error("Product not found");
      }

      if (product.quantity < quantity) {
        throw new Error(`Insufficient inventory. Only ${product.quantity} ${product.unit} remaining.`);
      }

      // 2. Deduct stock
      const updatedProduct = await tx.product.update({
        where: { id: productId },
        data: {
          quantity: {
            decrement: quantity,
          },
        },
      });

      // 3. Calculate price
      const totalAmount = product.price * quantity;

      // 4. Create Order
      const order = await tx.order.create({
        data: {
          buyerId: company.id,
          farmerId: product.farmerId,
          status: "PENDING",
          totalAmount,
        },
      });

      // 5. Create OrderItem
      await tx.orderItem.create({
        data: {
          orderId: order.id,
          productId,
          quantity,
          price: product.price, // Snapshotted price
        },
      });

      // 6. Create Payment tracker
      const payment = await tx.payment.create({
        data: {
          orderId: order.id,
          amount: totalAmount,
          status: "PENDING",
          paymentMethod,
          transactionId: `TXN-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
        },
      });

      // 7. Create Purchase record
      await tx.purchase.create({
        data: {
          buyerId: userId,
          productId,
          quantityPurchased: quantity,
          totalAmount,
        },
      });

      // 8. Notify farmer
      await tx.notification.create({
        data: {
          userId: product.farmer.userId,
          title: "New Bulk Order Received",
          message: `${company.companyName} has ordered ${quantity} ${product.unit} of ${product.name}.`,
          type: "ORDER_UPDATE",
        },
      });

      // 9. Log activity
      await tx.activityHistory.create({
        data: {
          userId,
          description: `Placed an order for ${quantity} ${product.unit} of ${product.name}.`,
        },
      });

      return { order, payment };
    });

    revalidatePath("/dashboard/company/orders");
    revalidatePath("/dashboard/farmer/orders");
    revalidatePath(`/marketplace/${productId}`);
    return { success: true, ...result };
  } catch (error: any) {
    console.error("Place order failed:", error);
    return { success: false, error: error.message || "Failed to process transaction" };
  }
}

export async function toggleWishlist(userId: string, productId: string) {
  try {
    const existing = await db.wishlist.findUnique({
      where: {
        userId_productId: { userId, productId },
      },
    });

    if (existing) {
      await db.wishlist.delete({
        where: { id: existing.id },
      });
      revalidatePath("/dashboard/company/wishlist");
      return { success: true, added: false };
    } else {
      await db.wishlist.create({
        data: { userId, productId },
      });
      revalidatePath("/dashboard/company/wishlist");
      return { success: true, added: true };
    }
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function submitReview(userId: string, productId: string, rating: number, comment: string) {
  try {
    const review = await db.review.create({
      data: {
        buyerId: userId,
        productId,
        rating,
        comment,
      },
    });
    revalidatePath(`/marketplace/${productId}`);
    return { success: true, review };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
