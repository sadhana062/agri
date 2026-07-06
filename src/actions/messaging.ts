"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function sendMessage(senderId: string, receiverId: string, content: string) {
  try {
    const message = await db.message.create({
      data: {
        senderId,
        receiverId,
        content,
      },
    });

    // Notify receiver
    await db.notification.create({
      data: {
        userId: receiverId,
        title: "New Message Received",
        message: content.length > 60 ? `${content.slice(0, 60)}...` : content,
        type: "MESSAGE",
      },
    });

    revalidatePath("/dashboard/farmer/messages");
    revalidatePath("/dashboard/company/messages");
    return { success: true, message };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getConversation(user1Id: string, user2Id: string) {
  try {
    const messages = await db.message.findMany({
      where: {
        OR: [
          { senderId: user1Id, receiverId: user2Id },
          { senderId: user2Id, receiverId: user1Id },
        ],
      },
      orderBy: { createdAt: "asc" },
      include: {
        sender: true,
        receiver: true,
      },
    });

    // Mark as read
    await db.message.updateMany({
      where: {
        senderId: user2Id,
        receiverId: user1Id,
        isRead: false,
      },
      data: { isRead: true },
    });

    return { success: true, messages };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getChatPartners(userId: string) {
  try {
    // Find all users who have sent messages to or received messages from this user
    const sent = await db.message.findMany({
      where: { senderId: userId },
      select: { receiver: true },
      distinct: ["receiverId"],
    });

    const received = await db.message.findMany({
      where: { receiverId: userId },
      select: { sender: true },
      distinct: ["senderId"],
    });

    // Combine and deduplicate
    const partnerMap = new Map();
    sent.forEach((m: any) => partnerMap.set(m.receiver.id, m.receiver));
    received.forEach((m: any) => partnerMap.set(m.sender.id, m.sender));

    return { success: true, partners: Array.from(partnerMap.values()) };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
