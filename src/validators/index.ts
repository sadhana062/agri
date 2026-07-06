import { z } from "zod";

export const LoginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const RegisterSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["FARMER", "COMPANY_BUYER"]),
  // Farmer specific fields
  farmName: z.string().optional(),
  farmLocation: z.string().optional(),
  farmSize: z.preprocess((val) => (val === "" ? undefined : Number(val)), z.number().min(0.1, "Size must be greater than 0").optional()),
  // Company specific fields
  companyName: z.string().optional(),
  registrationNumber: z.string().optional(),
  gstNumber: z.string().optional(),
  importExportLicense: z.string().optional(),
}).refine((data) => {
  if (data.role === "FARMER") {
    return !!data.farmName && !!data.farmLocation;
  }
  if (data.role === "COMPANY_BUYER") {
    return !!data.companyName;
  }
  return true;
}, {
  message: "Required farm/company details are missing",
  path: ["role"],
});

export const ProductSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.preprocess((val) => val || "No description provided.", z.string().min(10, "Description must be at least 10 characters").optional()),
  price: z.preprocess((val) => Number(val), z.number().min(1, "Price must be at least 1")),
  quantity: z.preprocess((val) => Number(val), z.number().min(0, "Quantity cannot be negative")),
  unit: z.string().min(1, "Unit is required"),
  categoryId: z.string().uuid("Invalid category selection"),
  imageUrl: z.string().optional().nullable(),
});

export const CompanyVerificationSchema = z.object({
  registrationNumber: z.string().min(5, "Registration number is required"),
  gstNumber: z.string().min(15, "GST number must be 15 characters").max(15, "GST number must be 15 characters"),
  importExportLicense: z.string().min(5, "Import Export License is required"),
  gstDocUrl: z.string().url("Valid GST Document URL is required"),
  regDocUrl: z.string().url("Valid Registration Document URL is required"),
  ieDocUrl: z.string().url("Valid Import Export License URL is required"),
  additionalDocUrl: z.string().url().optional().nullable(),
});

export const PlaceOrderSchema = z.object({
  productId: z.string().uuid("Invalid product"),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  paymentMethod: z.string().min(3, "Payment method is required"),
});
