"use server";

import { db } from "@/lib/db";
import bcrypt from "bcryptjs";
import { RegisterSchema } from "@/validators";

export async function registerUser(formData: any) {
  try {
    // Validate form inputs
    const validatedData = RegisterSchema.parse(formData);
    const { email, password, name, role } = validatedData;

    // Check if user exists
    const existingUser = await db.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return { success: false, error: "Email already registered" };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user and profile in a transaction
    const user = await db.$transaction(async (tx: any) => {
      const newUser = await tx.user.create({
        data: {
          name,
          email: email.toLowerCase(),
          password: hashedPassword,
          role,
        },
      });

      if (role === "FARMER") {
        await tx.farmer.create({
          data: {
            userId: newUser.id,
            farmName: validatedData.farmName || "Unnamed Farm",
            farmLocation: validatedData.farmLocation || "Unknown",
            farmSize: validatedData.farmSize || 0,
            farmDescription: "Fresh producer ready for business.",
          },
        });
      } else if (role === "COMPANY_BUYER") {
        await tx.company.create({
          data: {
            userId: newUser.id,
            companyName: validatedData.companyName || "Unnamed Company",
            isVerified: false,
            verificationStatus: "PENDING",
          },
        });
      }

      // Create welcome notification
      await tx.notification.create({
        data: {
          userId: newUser.id,
          title: "Welcome to AgriBridge Global",
          message: `Hello ${name || "User"}, thank you for joining our enterprise marketplace.`,
          type: "SYSTEM",
        },
      });

      // Audit Log
      await tx.auditLog.create({
        data: {
          userId: newUser.id,
          action: "REGISTER",
          details: `Registered as ${role}`,
        },
      });

      // Activity history
      await tx.activityHistory.create({
        data: {
          userId: newUser.id,
          description: `Created account as a platform ${role.toLowerCase()}.`,
        },
      });

      return newUser;
    });

    return { success: true, user: { id: user.id, email: user.email, name: user.name, role: user.role } };
  } catch (error: any) {
    console.error("Registration failed:", error);
    return { success: false, error: error.message || "Something went wrong during registration" };
  }
}
