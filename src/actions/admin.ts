"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getAdminStats() {
  try {
    const totalUsers = await db.user.count();
    const totalFarmers = await db.farmer.count();
    const totalCompanies = await db.company.count();
    const pendingVerifications = await db.company.count({
      where: { verificationStatus: "PENDING" },
    });
    
    const totalProducts = await db.product.count();
    
    // Aggregation of total orders amount
    const totalPaymentsAggr = await db.payment.aggregate({
      where: { status: "COMPLETED" },
      _sum: {
        amount: true,
      },
    });

    const activeOrders = await db.order.count({
      where: { status: { in: ["PENDING", "ACCEPTED", "SHIPPED"] } },
    });

    return {
      success: true,
      stats: {
        totalUsers,
        totalFarmers,
        totalCompanies,
        pendingVerifications,
        totalProducts,
        totalSalesVolume: totalPaymentsAggr._sum.amount ?? 0,
        activeOrders,
      },
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function processCompanyVerification(
  requestId: string,
  companyId: string,
  action: "APPROVED" | "REJECTED",
  feedback: string,
  adminUserId: string
) {
  try {
    const result = await db.$transaction(async (tx: any) => {
      // 1. Update VerificationRequest
      const request = await tx.verificationRequest.update({
        where: { id: requestId },
        data: {
          status: action,
          adminFeedback: feedback,
        },
      });

      // 2. Update Company profile
      const company = await tx.company.update({
        where: { id: companyId },
        data: {
          verificationStatus: action,
          isVerified: action === "APPROVED",
        },
        include: { user: true },
      });

      // 3. Create notification for buyer
      await tx.notification.create({
        data: {
          userId: company.userId,
          title: action === "APPROVED" ? "Company Profile Verified" : "Verification Request Rejected",
          message: action === "APPROVED" 
            ? "Congratulations! Your profile has been approved. You can now browse products and place bulk orders."
            : `Verification was rejected. Feedback: ${feedback}`,
          type: "VERIFICATION",
        },
      });

      // 4. Write Audit Log
      await tx.auditLog.create({
        data: {
          userId: adminUserId,
          action: action === "APPROVED" ? "VERIFY_COMPANY_APPROVE" : "VERIFY_COMPANY_REJECT",
          details: `Processed verification for ${company.companyName}. Result: ${action}. Feedback: ${feedback}`,
        },
      });

      return { request, company };
    });

    revalidatePath("/dashboard/admin/verification");
    revalidatePath("/dashboard/company/verification");
    return { success: true, ...result };
  } catch (error: any) {
    console.error("Admin verification processing failed:", error);
    return { success: false, error: error.message || "Failed to process verification" };
  }
}

export async function getUsersWithProfiles() {
  try {
    const users = await db.user.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        farmer: true,
        company: true,
      },
    });
    return { success: true, users };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getAuditLogs() {
  try {
    const logs = await db.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      include: { user: true },
      take: 100,
    });
    return { success: true, logs };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
