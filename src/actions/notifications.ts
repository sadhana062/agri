"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getUserNotifications(userId: string) {
  try {
    const notifications = await db.notification.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
    return { success: true, notifications };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function markNotificationAsRead(notificationId: string, userId: string) {
  try {
    await db.notification.update({
      where: { id: notificationId, userId },
      data: { isRead: true },
    });
    revalidatePath("/dashboard/farmer");
    revalidatePath("/dashboard/company");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function clearAllNotifications(userId: string) {
  try {
    await db.notification.deleteMany({
      where: { userId },
    });
    revalidatePath("/dashboard/farmer");
    revalidatePath("/dashboard/company");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
